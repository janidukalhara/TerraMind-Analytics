import { useGetDashboardStats, useGetWasteVolumeByType, useGetZoneRisk } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, MapPin, TrendingUp, BrainCircuit } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { RiskBadge, ModelBadge } from "@/components/badges";
import { Skeleton } from "@/components/ui/skeleton";

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useGetDashboardStats();
  const { data: volumeData, isLoading: volumeLoading } = useGetWasteVolumeByType();
  const { data: zoneRisk, isLoading: zoneRiskLoading } = useGetZoneRisk();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">Command Center</h1>
        <p className="text-muted-foreground text-sm mt-0.5">Predictive Waste Intelligence Overview</p>
      </div>

      {/* Stats — 2-col on mobile, 4-col on lg */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatsCard title="Total Predicted Surges" value={stats?.totalPredictions} icon={TrendingUp} loading={statsLoading} />
        <StatsCard title="High-Risk Zones" value={stats?.highRiskZones} icon={MapPin} loading={statsLoading} valueClassName={stats?.highRiskZones && stats.highRiskZones > 0 ? "text-orange-500" : ""} />
        <StatsCard title="Avg Confidence" value={stats?.avgConfidenceScore ? `${Math.round(stats.avgConfidenceScore * 100)}%` : undefined} icon={BrainCircuit} loading={statsLoading} />
        <StatsCard title="Critical Alerts" value={stats?.criticalAlerts} icon={AlertTriangle} loading={statsLoading} valueClassName={stats?.criticalAlerts && stats.criticalAlerts > 0 ? "text-red-500" : ""} />
      </div>

      {/* Chart + Zone Risk — stacked on mobile, side-by-side on lg */}
      <div className="grid gap-4 lg:grid-cols-7">
        <Card className="lg:col-span-4 bg-card/50 backdrop-blur border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Surge Volume by Waste Type</CardTitle>
          </CardHeader>
          <CardContent className="pl-0 pr-2">
            <div className="h-[240px] sm:h-[280px] w-full">
              {volumeLoading ? (
                <div className="flex items-center justify-center h-full"><Skeleton className="h-full w-full opacity-10" /></div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={volumeData ?? []} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                    <XAxis dataKey="wasteType" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} fontFamily="var(--font-mono)" />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}%`} fontFamily="var(--font-mono)" width={40} />
                    <Tooltip cursor={{ fill: "hsl(var(--muted)/0.2)" }} contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", borderRadius: "4px", fontFamily: "var(--font-mono)", fontSize: "11px" }} />
                    <Bar dataKey="totalSurgePercentage" radius={[4, 4, 0, 0]}>
                      {(volumeData ?? []).map((_, idx) => <Cell key={idx} fill="hsl(var(--primary))" />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3 bg-card/50 backdrop-blur border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Zone Risk Matrix</CardTitle>
          </CardHeader>
          <CardContent>
            {zoneRiskLoading ? (
              <div className="space-y-3">{[1,2,3,4].map(i => <Skeleton key={i} className="h-10 w-full opacity-10" />)}</div>
            ) : (
              <div className="space-y-3">
                {zoneRisk?.map((zone) => (
                  <div key={zone.zone} className="flex items-center justify-between border-b border-border/40 pb-2.5 last:border-0 last:pb-0">
                    <div className="flex flex-col min-w-0 mr-2">
                      <span className="font-medium text-sm truncate">{zone.zone}</span>
                      <span className="text-[0.68rem] text-muted-foreground font-mono">Max Surge: {zone.maxSurgePercentage}%</span>
                    </div>
                    <RiskBadge level={zone.riskLevel} />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Predictions — scrollable table on mobile */}
      <Card className="bg-card/50 backdrop-blur border-border/50">
        <CardHeader className="pb-2">
          <CardTitle className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Active Intelligence — Recent Predictions</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {statsLoading ? (
            <div className="space-y-2 p-4">{[1,2,3].map(i => <Skeleton key={i} className="h-10 w-full opacity-10" />)}</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[560px]">
                <thead>
                  <tr className="border-b border-border/50 bg-muted/20">
                    <th className="text-left py-2.5 px-4 font-mono text-[0.63rem] uppercase tracking-widest text-muted-foreground">Date</th>
                    <th className="text-left py-2.5 px-4 font-mono text-[0.63rem] uppercase tracking-widest text-muted-foreground">Zone</th>
                    <th className="text-left py-2.5 px-4 font-mono text-[0.63rem] uppercase tracking-widest text-muted-foreground">Type</th>
                    <th className="text-right py-2.5 px-4 font-mono text-[0.63rem] uppercase tracking-widest text-muted-foreground">Surge</th>
                    <th className="text-left py-2.5 px-4 font-mono text-[0.63rem] uppercase tracking-widest text-muted-foreground">Model</th>
                    <th className="text-right py-2.5 px-4 font-mono text-[0.63rem] uppercase tracking-widest text-muted-foreground">Conf</th>
                  </tr>
                </thead>
                <tbody>
                  {stats?.recentPredictions?.map((pred) => (
                    <tr key={pred.id} className="border-b border-border/30 hover:bg-muted/15 transition-colors last:border-0">
                      <td className="py-2.5 px-4 font-mono text-xs text-muted-foreground whitespace-nowrap">{new Date(pred.targetDate).toLocaleDateString()}</td>
                      <td className="py-2.5 px-4 font-medium text-sm whitespace-nowrap">{pred.predictedZone}</td>
                      <td className="py-2.5 px-4 text-xs text-muted-foreground">{pred.wasteType}</td>
                      <td className="py-2.5 px-4 text-right font-mono text-sm text-primary font-semibold">+{pred.surgePercentage}%</td>
                      <td className="py-2.5 px-4"><ModelBadge model={pred.modelUsed} /></td>
                      <td className="py-2.5 px-4 text-right font-mono text-xs text-muted-foreground">{Math.round(pred.confidenceScore * 100)}%</td>
                    </tr>
                  ))}
                  {(!stats?.recentPredictions || stats.recentPredictions.length === 0) && (
                    <tr><td colSpan={6} className="text-center py-10 text-muted-foreground text-sm">No recent predictions found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function StatsCard({ title, value, icon: Icon, loading, valueClassName = "" }: { title: string; value?: number | string; icon: React.ElementType; loading: boolean; valueClassName?: string }) {
  return (
    <Card className="bg-card/50 backdrop-blur border-border/50">
      <CardHeader className="flex flex-row items-center justify-between pb-1.5 pt-4 px-4 space-y-0">
        <CardTitle className="font-mono text-[0.6rem] sm:text-xs uppercase tracking-wider text-muted-foreground leading-tight">{title}</CardTitle>
        <Icon className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
      </CardHeader>
      <CardContent className="px-4 pb-4 pt-1">
        {loading ? (
          <Skeleton className="h-7 w-14 opacity-10 mt-1" />
        ) : (
          <div className={`text-2xl sm:text-3xl font-bold font-mono tracking-tight ${valueClassName}`}>
            {value !== undefined ? value : "0"}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
