import { useState } from "react";
import { useGetPredictions } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { ModelBadge } from "@/components/badges";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";

export default function Predictions() {
  const { data: predictions, isLoading } = useGetPredictions();
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  const filteredPredictions = predictions?.filter(p => {
    const matchesSearch = p.predictedZone.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === "all" || p.wasteType === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Prediction Logs</h1>
        <p className="text-muted-foreground mt-1">Full database of all forecasted waste surges.</p>
      </div>

      <Card className="bg-card/50 backdrop-blur border-border/50">
        <CardHeader className="border-b border-border/50 pb-4">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <CardTitle className="font-mono text-sm uppercase tracking-wider text-muted-foreground">Log Registry</CardTitle>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Filter by zone..." 
                  className="pl-9 bg-background font-mono text-sm border-border/50 h-9"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-[140px] bg-background border-border/50 h-9 font-mono text-xs uppercase">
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
          <Table>
            <TableHeader className="bg-muted/30">
              <TableRow className="hover:bg-transparent border-border/50">
                <TableHead className="font-mono text-[0.65rem] uppercase tracking-widest py-3">ID</TableHead>
                <TableHead className="font-mono text-[0.65rem] uppercase tracking-widest">Target Date</TableHead>
                <TableHead className="font-mono text-[0.65rem] uppercase tracking-widest">Zone</TableHead>
                <TableHead className="font-mono text-[0.65rem] uppercase tracking-widest">Type</TableHead>
                <TableHead className="font-mono text-[0.65rem] uppercase tracking-widest text-right">Surge</TableHead>
                <TableHead className="font-mono text-[0.65rem] uppercase tracking-widest">Model</TableHead>
                <TableHead className="font-mono text-[0.65rem] uppercase tracking-widest text-right">Conf</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i} className="border-border/50">
                    <TableCell><Skeleton className="h-4 w-8 opacity-10" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-24 opacity-10" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-32 opacity-10" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-20 opacity-10" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-12 opacity-10 ml-auto" /></TableCell>
                    <TableCell><Skeleton className="h-6 w-20 opacity-10 rounded-full" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-12 opacity-10 ml-auto" /></TableCell>
                  </TableRow>
                ))
              ) : filteredPredictions?.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-12 text-muted-foreground font-mono text-sm">
                    No predictions found matching filters.
                  </TableCell>
                </TableRow>
              ) : (
                filteredPredictions?.map((pred) => (
                  <TableRow key={pred.id} className="border-border/50 hover:bg-muted/20">
                    <TableCell className="font-mono text-xs text-muted-foreground">#{pred.id}</TableCell>
                    <TableCell className="font-mono text-xs text-foreground">
                      {new Date(pred.targetDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="font-medium">{pred.predictedZone}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{pred.wasteType}</TableCell>
                    <TableCell className="text-right font-mono text-red-500 font-medium">+{pred.surgePercentage}%</TableCell>
                    <TableCell><ModelBadge model={pred.modelUsed} /></TableCell>
                    <TableCell className="text-right font-mono text-primary">
                      {Math.round(pred.confidenceScore * 100)}%
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
