import { useGetDashboardStats, useGetWasteVolumeByType, useGetZoneRisk } from "@workspace/api-client-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, MapPin, TrendingUp, BrainCircuit } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { RiskBadge, ModelBadge } from "@/components/badges";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useGetDashboardStats();
  const { data: volumeData, isLoading: volumeLoading } = useGetWasteVolumeByType();
  const { data: zoneRisk, isLoading: zoneRiskLoading } = useGetZoneRisk();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Command Center</h1>
        <p className="text-muted-foreground mt-1">Predictive Waste Intelligence Overview</p>
      </div>

      {/* Stats Row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard 
          title="Total Predicted Surges" 
          value={stats?.totalPredictions} 
          icon={TrendingUp} 
          loading={statsLoading} 
        />
        <StatsCard 
          title="High-Risk Zones" 
          value={stats?.highRiskZones} 
          icon={MapPin} 
          loading={statsLoading}
          valueClassName={stats?.highRiskZones && stats.highRiskZones > 0 ? "text-orange-500" : ""}
        />
        <StatsCard 
          title="Avg Confidence" 
          value={stats?.avgConfidenceScore ? `${Math.round(stats.avgConfidenceScore * 100)}%` : undefined} 
          icon={BrainCircuit} 
          loading={statsLoading} 
        />
        <StatsCard 
          title="Critical Alerts" 
          value={stats?.criticalAlerts} 
          icon={AlertTriangle} 
          loading={statsLoading}
          valueClassName={stats?.criticalAlerts && stats.criticalAlerts > 0 ? "text-red-500" : ""}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Chart */}
        <Card className="lg:col-span-4 bg-card/50 backdrop-blur border-border/50">
          <CardHeader>
            <CardTitle className="font-mono text-sm uppercase tracking-wider text-muted-foreground">Surge Volume by Waste Type</CardTitle>
          </CardHeader>
          <CardContent className="pl-0">
            <div className="h-[300px] w-full">
              {volumeLoading ? (
                <div className="flex items-center justify-center h-full">
                  <Skeleton className="h-full w-full opacity-10" />
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={volumeData || []} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                    <XAxis 
                      dataKey="wasteType" 
                      stroke="hsl(var(--muted-foreground))" 
                      fontSize={12} 
                      tickLine={false}
                      axisLine={false}
                      fontFamily="var(--font-mono)"
                    />
                    <YAxis 
                      stroke="hsl(var(--muted-foreground))" 
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(value) => `${value}%`}
                      fontFamily="var(--font-mono)"
                    />
                    <Tooltip 
                      cursor={{fill: 'hsl(var(--muted)/0.2)'}}
                      contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '4px', fontFamily: 'var(--font-mono)', fontSize: '12px' }}
                    />
                    <Bar dataKey="totalSurgePercentage" radius={[4, 4, 0, 0]}>
                      {(volumeData || []).map((entry, index) => (
                        <Cell key={`cell-${index}`} fill="hsl(var(--primary))" />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Zone Risk Overview */}
        <Card className="lg:col-span-3 bg-card/50 backdrop-blur border-border/50">
          <CardHeader>
            <CardTitle className="font-mono text-sm uppercase tracking-wider text-muted-foreground">Zone Risk Matrix</CardTitle>
          </CardHeader>
          <CardContent>
            {zoneRiskLoading ? (
              <div className="space-y-4">
                {[1,2,3,4].map(i => <Skeleton key={i} className="h-12 w-full opacity-10" />)}
              </div>
            ) : (
              <div className="space-y-4">
                {zoneRisk?.map((zone) => (
                  <div key={zone.zone} className="flex items-center justify-between border-b border-border/50 pb-3 last:border-0 last:pb-0">
                    <div className="flex flex-col">
                      <span className="font-medium text-sm">{zone.zone}</span>
                      <span className="text-xs text-muted-foreground font-mono">Max Surge: {zone.maxSurgePercentage}%</span>
                    </div>
                    <RiskBadge level={zone.riskLevel} />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Predictions Table */}
      <Card className="bg-card/50 backdrop-blur border-border/50">
        <CardHeader>
          <CardTitle className="font-mono text-sm uppercase tracking-wider text-muted-foreground">Active Intelligence (Recent Predictions)</CardTitle>
        </CardHeader>
        <CardContent>
          {statsLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-10 w-full opacity-10" />
              <Skeleton className="h-10 w-full opacity-10" />
              <Skeleton className="h-10 w-full opacity-10" />
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent border-border/50">
                  <TableHead className="font-mono text-xs uppercase tracking-wider">Date</TableHead>
                  <TableHead className="font-mono text-xs uppercase tracking-wider">Zone</TableHead>
                  <TableHead className="font-mono text-xs uppercase tracking-wider">Waste Type</TableHead>
                  <TableHead className="font-mono text-xs uppercase tracking-wider text-right">Surge %</TableHead>
                  <TableHead className="font-mono text-xs uppercase tracking-wider">Model</TableHead>
                  <TableHead className="font-mono text-xs uppercase tracking-wider text-right">Confidence</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {stats?.recentPredictions?.map((pred) => (
                  <TableRow key={pred.id} className="border-border/50">
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {new Date(pred.targetDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="font-medium">{pred.predictedZone}</TableCell>
                    <TableCell>{pred.wasteType}</TableCell>
                    <TableCell className="text-right font-mono text-primary">+{pred.surgePercentage}%</TableCell>
                    <TableCell><ModelBadge model={pred.modelUsed} /></TableCell>
                    <TableCell className="text-right font-mono text-muted-foreground">
                      {Math.round(pred.confidenceScore * 100)}%
                    </TableCell>
                  </TableRow>
                ))}
                {(!stats?.recentPredictions || stats.recentPredictions.length === 0) && (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">No recent predictions found.</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function StatsCard({ title, value, icon: Icon, loading, valueClassName = "" }: { title: string, value?: number | string, icon: any, loading: boolean, valueClassName?: string }) {
  return (
    <Card className="bg-card/50 backdrop-blur border-border/50">
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <CardTitle className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        {loading ? (
          <Skeleton className="h-8 w-16 opacity-10 mt-1" />
        ) : (
          <div className={`text-3xl font-bold font-mono tracking-tight ${valueClassName}`}>
            {value !== undefined ? value : "0"}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
