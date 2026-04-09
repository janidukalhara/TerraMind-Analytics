import { Router, type IRouter } from "express";
import { db, predictionsTable, scrapedEventsTable } from "@workspace/db";
import { desc, eq, sql } from "drizzle-orm";
import {
  TriggerAnalysisBody,
  TriggerAnalysisResponse,
  GetPredictionsResponse,
  GetDashboardStatsResponse,
  GetEventsResponse,
  GetZoneRiskResponse,
  GetWasteVolumeByTypeResponse,
} from "@workspace/api-zod";
import { analyzeEventText } from "../lib/waste-prediction";

const router: IRouter = Router();

router.get("/dashboard-stats", async (req, res): Promise<void> => {
  const predictions = await db
    .select()
    .from(predictionsTable)
    .orderBy(desc(predictionsTable.createdAt));

  const totalPredictions = predictions.length;
  const highRiskZones = new Set(
    predictions.filter((p) => p.surgePercentage >= 35).map((p) => p.predictedZone)
  ).size;

  const avgConfidenceScore =
    predictions.length > 0
      ? predictions.reduce((sum, p) => sum + parseFloat(String(p.confidenceScore)), 0) /
        predictions.length
      : 0;

  const criticalAlerts = predictions.filter((p) => p.surgePercentage >= 50).length;
  const geminiUsage = predictions.filter((p) => p.modelUsed === "Gemini").length;
  const bertFallbackUsage = predictions.filter((p) => p.modelUsed === "BERT_Fallback").length;

  const recentPredictions = predictions.slice(0, 10).map((p) => ({
    id: p.id,
    eventId: p.eventId ?? null,
    predictedZone: p.predictedZone,
    targetDate: String(p.targetDate),
    wasteType: p.wasteType as "Organic" | "Plastic" | "E-Waste",
    surgePercentage: p.surgePercentage,
    modelUsed: p.modelUsed as "Gemini" | "BERT_Fallback",
    confidenceScore: parseFloat(String(p.confidenceScore)),
    sourceText: p.sourceText ?? null,
    createdAt: p.createdAt.toISOString(),
  }));

  const stats = {
    totalPredictions,
    highRiskZones,
    avgConfidenceScore: Math.round(avgConfidenceScore * 100) / 100,
    criticalAlerts,
    geminiUsage,
    bertFallbackUsage,
    recentPredictions,
  };

  res.json(GetDashboardStatsResponse.parse(stats));
});

router.get("/predictions", async (req, res): Promise<void> => {
  const predictions = await db
    .select()
    .from(predictionsTable)
    .orderBy(desc(predictionsTable.createdAt));

  const mapped = predictions.map((p) => ({
    id: p.id,
    eventId: p.eventId ?? null,
    predictedZone: p.predictedZone,
    targetDate: String(p.targetDate),
    wasteType: p.wasteType as "Organic" | "Plastic" | "E-Waste",
    surgePercentage: p.surgePercentage,
    modelUsed: p.modelUsed as "Gemini" | "BERT_Fallback",
    confidenceScore: parseFloat(String(p.confidenceScore)),
    sourceText: p.sourceText ?? null,
    createdAt: p.createdAt.toISOString(),
  }));

  res.json(GetPredictionsResponse.parse(mapped));
});

router.post("/trigger-analysis", async (req, res): Promise<void> => {
  const parsed = TriggerAnalysisBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { text, municipalityZone } = parsed.data;

  const prediction = await analyzeEventText(text);

  const [inserted] = await db
    .insert(predictionsTable)
    .values({
      predictedZone: municipalityZone ?? prediction.predictedZone,
      targetDate: prediction.targetDate,
      wasteType: prediction.wasteType,
      surgePercentage: prediction.surgePercentage,
      modelUsed: prediction.modelUsed,
      confidenceScore: String(prediction.confidenceScore),
      sourceText: text.slice(0, 500),
    })
    .returning();

  if (!inserted) {
    res.status(500).json({ error: "Failed to save prediction" });
    return;
  }

  res.json(
    TriggerAnalysisResponse.parse({
      id: inserted.id,
      eventId: inserted.eventId ?? null,
      predictedZone: inserted.predictedZone,
      targetDate: String(inserted.targetDate),
      wasteType: inserted.wasteType as "Organic" | "Plastic" | "E-Waste",
      surgePercentage: inserted.surgePercentage,
      modelUsed: inserted.modelUsed as "Gemini" | "BERT_Fallback",
      confidenceScore: parseFloat(String(inserted.confidenceScore)),
      sourceText: inserted.sourceText ?? null,
      createdAt: inserted.createdAt.toISOString(),
    })
  );
});

router.get("/events", async (req, res): Promise<void> => {
  const events = await db
    .select()
    .from(scrapedEventsTable)
    .orderBy(desc(scrapedEventsTable.createdAt));

  const mapped = events.map((e) => ({
    id: e.id,
    sourceUrl: e.sourceUrl,
    rawText: e.rawText,
    datePublished: String(e.datePublished),
    status: e.status as "pending" | "processed",
    createdAt: e.createdAt.toISOString(),
  }));

  res.json(GetEventsResponse.parse(mapped));
});

router.get("/zone-risk", async (req, res): Promise<void> => {
  const predictions = await db.select().from(predictionsTable);

  const zoneMap = new Map<
    string,
    { surges: number[]; maxSurge: number }
  >();

  for (const p of predictions) {
    const zone = p.predictedZone;
    if (!zoneMap.has(zone)) {
      zoneMap.set(zone, { surges: [], maxSurge: 0 });
    }
    const entry = zoneMap.get(zone)!;
    entry.surges.push(p.surgePercentage);
    entry.maxSurge = Math.max(entry.maxSurge, p.surgePercentage);
  }

  const getRiskLevel = (maxSurge: number): "Low" | "Medium" | "High" | "Critical" => {
    if (maxSurge >= 60) return "Critical";
    if (maxSurge >= 40) return "High";
    if (maxSurge >= 25) return "Medium";
    return "Low";
  };

  const zoneRisk = Array.from(zoneMap.entries()).map(([zone, data]) => ({
    zone,
    riskLevel: getRiskLevel(data.maxSurge) as "Low" | "Medium" | "High" | "Critical",
    surgeCount: data.surges.length,
    maxSurgePercentage: data.maxSurge,
  }));

  res.json(GetZoneRiskResponse.parse(zoneRisk));
});

router.get("/waste-volume-by-type", async (req, res): Promise<void> => {
  const predictions = await db.select().from(predictionsTable);

  const typeMap = new Map<
    string,
    { totalSurge: number; count: number; totalConfidence: number }
  >();

  for (const p of predictions) {
    const type = p.wasteType;
    if (!typeMap.has(type)) {
      typeMap.set(type, { totalSurge: 0, count: 0, totalConfidence: 0 });
    }
    const entry = typeMap.get(type)!;
    entry.totalSurge += p.surgePercentage;
    entry.count += 1;
    entry.totalConfidence += parseFloat(String(p.confidenceScore));
  }

  for (const type of ["Organic", "Plastic", "E-Waste"]) {
    if (!typeMap.has(type)) {
      typeMap.set(type, { totalSurge: 0, count: 0, totalConfidence: 0 });
    }
  }

  const result = Array.from(typeMap.entries()).map(([wasteType, data]) => ({
    wasteType,
    totalSurgePercentage: data.totalSurge,
    predictionCount: data.count,
    avgConfidence:
      data.count > 0
        ? Math.round((data.totalConfidence / data.count) * 100) / 100
        : 0,
  }));

  res.json(GetWasteVolumeByTypeResponse.parse(result));
});

export default router;
