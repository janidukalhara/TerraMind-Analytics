import { useState } from "react";
import { useGetPredictions } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ModelBadge, RiskBadge } from "@/components/badges";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";

export default function Predictions() {
  const { data: predictions, isLoading } = useGetPredictions();
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  const filtered = predictions?.filter((p) => {
    const matchSearch = p.predictedZone.toLowerCase().includes(searchTerm.toLowerCase());
    const matchType = typeFilter === "all" || p.wasteType === typeFilter;
    return matchSearch && matchType;
  });

  const getSurgeRisk = (pct: number): "Low" | "Medium" | "High" | "Critical" => {
    if (pct >= 60) return "Critical";
    if (pct >= 40) return "High";
    if (pct >= 25) return "Medium";
    return "Low";
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Prediction Logs</h1>
        <p className="text-muted-foreground text-sm mt-0.5">Full database of all forecasted waste surges.</p>
      </div>

      <Card className="bg-card/50 backdrop-blur border-border/50">
        <CardHeader className="border-b border-border/50 pb-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Log Registry</CardTitle>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-52">
                <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                <Input
                  placeholder="Filter by zone..."
                  className="pl-8 bg-background font-mono text-xs border-border/50 h-8"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-full sm:w-[130px] bg-background border-border/50 h-8 font-mono text-xs uppercase">
                  <SelectValue placeholder="Waste Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Organic">Organic</SelectItem>
                  <SelectItem value="Plastic">Plastic</SelectItem>
                  <SelectItem value="E-Waste">E-Waste</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {/* Desktop table */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full text-sm min-w-[600px]">
              <thead>
                <tr className="border-b border-border/50 bg-muted/20">
                  {["ID", "Target Date", "Zone", "Type", "Surge", "Risk", "Model", "Conf"].map((h, i) => (
                    <th key={h} className={`py-2.5 px-4 font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground ${i >= 4 ? "text-right" : "text-left"}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <tr key={i} className="border-b border-border/30">
                      {Array.from({ length: 8 }).map((_, j) => (
                        <td key={j} className="py-2.5 px-4"><Skeleton className="h-4 w-full opacity-10" /></td>
                      ))}
                    </tr>
                  ))
                ) : filtered?.length === 0 ? (
                  <tr><td colSpan={8} className="text-center py-12 text-muted-foreground font-mono text-sm">No predictions match filters.</td></tr>
                ) : (
                  filtered?.map((pred) => (
                    <tr key={pred.id} className="border-b border-border/25 hover:bg-muted/15 transition-colors last:border-0">
                      <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground">#{pred.id}</td>
                      <td className="py-2.5 px-4 font-mono text-xs whitespace-nowrap">{new Date(pred.targetDate).toLocaleDateString()}</td>
                      <td className="py-2.5 px-4 font-medium">{pred.predictedZone}</td>
                      <td className="py-2.5 px-4 text-xs text-muted-foreground">{pred.wasteType}</td>
                      <td className="py-2.5 px-4 text-right font-mono text-sm text-red-400 font-semibold">+{pred.surgePercentage}%</td>
                      <td className="py-2.5 px-4 text-right"><RiskBadge level={getSurgeRisk(pred.surgePercentage)} /></td>
                      <td className="py-2.5 px-4 text-right"><ModelBadge model={pred.modelUsed} /></td>
                      <td className="py-2.5 px-4 text-right font-mono text-xs text-primary">{Math.round(pred.confidenceScore * 100)}%</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile card list */}
          <div className="sm:hidden divide-y divide-border/30">
            {isLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="p-4 space-y-2">
                  <Skeleton className="h-4 w-2/3 opacity-10" />
                  <Skeleton className="h-4 w-1/2 opacity-10" />
                </div>
              ))
            ) : filtered?.length === 0 ? (
              <div className="text-center py-10 text-muted-foreground text-sm">No predictions match filters.</div>
            ) : (
              filtered?.map((pred) => (
                <div key={pred.id} className="p-4 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-semibold text-sm">{pred.predictedZone}</div>
                      <div className="text-xs text-muted-foreground font-mono mt-0.5">{new Date(pred.targetDate).toLocaleDateString()} · {pred.wasteType}</div>
                    </div>
                    <span className="text-lg font-bold font-mono text-red-400 shrink-0">+{pred.surgePercentage}%</span>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <RiskBadge level={getSurgeRisk(pred.surgePercentage)} />
                    <ModelBadge model={pred.modelUsed} />
                    <span className="text-xs font-mono text-primary ml-auto">{Math.round(pred.confidenceScore * 100)}% conf</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
