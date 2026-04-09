import { useGetEvents } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ExternalLink } from "lucide-react";

export default function Events() {
  const { data: events, isLoading } = useGetEvents();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Intelligence Sources</h1>
        <p className="text-muted-foreground mt-1">Raw scraped events pending or processed by the AI engine.</p>
      </div>

      <Card className="bg-card/50 backdrop-blur border-border/50">
        <CardHeader className="border-b border-border/50">
          <CardTitle className="font-mono text-sm uppercase tracking-wider text-muted-foreground">Event Intake Log</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-muted/30">
              <TableRow className="hover:bg-transparent border-border/50">
                <TableHead className="font-mono text-[0.65rem] uppercase tracking-widest py-3">Published</TableHead>
                <TableHead className="font-mono text-[0.65rem] uppercase tracking-widest w-1/2">Snippet</TableHead>
                <TableHead className="font-mono text-[0.65rem] uppercase tracking-widest">Source URL</TableHead>
                <TableHead className="font-mono text-[0.65rem] uppercase tracking-widest text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i} className="border-border/50">
                    <TableCell><Skeleton className="h-4 w-24 opacity-10" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-full opacity-10" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-32 opacity-10" /></TableCell>
                    <TableCell><Skeleton className="h-6 w-20 opacity-10 rounded-full ml-auto" /></TableCell>
                  </TableRow>
                ))
              ) : events?.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center py-12 text-muted-foreground font-mono text-sm">
                    No intelligence events recorded.
                  </TableCell>
                </TableRow>
              ) : (
                events?.map((event) => (
                  <TableRow key={event.id} className="border-border/50 hover:bg-muted/20">
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {new Date(event.datePublished).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <div className="line-clamp-2 text-sm text-muted-foreground">
                        {event.rawText}
                      </div>
                    </TableCell>
                    <TableCell>
                      <a href={event.sourceUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs text-primary hover:underline font-mono">
                        Source <ExternalLink className="h-3 w-3" />
                      </a>
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant="outline" className={
                        event.status === 'processed' 
                          ? "bg-green-500/10 text-green-500 border-green-500/20 font-mono text-[0.6rem] uppercase tracking-widest"
                          : "bg-yellow-500/10 text-yellow-500 border-yellow-500/20 font-mono text-[0.6rem] uppercase tracking-widest"
                      }>
                        {event.status}
                      </Badge>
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
