import { pgTable, text, serial, timestamp, date, integer, numeric } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { scrapedEventsTable } from "./scraped-events";

export const predictionsTable = pgTable("predictions", {
  id: serial("id").primaryKey(),
  eventId: integer("event_id").references(() => scrapedEventsTable.id),
  predictedZone: text("predicted_zone").notNull(),
  targetDate: date("target_date").notNull(),
  wasteType: text("waste_type").notNull(),
  surgePercentage: integer("surge_percentage").notNull(),
  modelUsed: text("model_used").notNull(),
  confidenceScore: numeric("confidence_score", { precision: 4, scale: 2 }).notNull(),
  sourceText: text("source_text"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertPredictionSchema = createInsertSchema(predictionsTable).omit({ id: true, createdAt: true });
export type InsertPrediction = z.infer<typeof insertPredictionSchema>;
export type Prediction = typeof predictionsTable.$inferSelect;
