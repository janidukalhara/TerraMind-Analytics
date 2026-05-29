import { useGetEvents } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ExternalLink } from "lucide-react";

export default function Events() {
  const { data: events, isLoading } = useGetEvents();

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Intelligence Sources</h1>
        <p className="text-muted-foreground text-sm mt-0.5">Raw scraped events pending or processed by the AI engine.</p>
      </div>

      <Card className="bg-card/50 backdrop-blur border-border/50">
        <CardHeader className="border-b border-border/50 pb-3">
          <CardTitle className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Event Intake Log</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {/* Desktop table */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full text-sm min-w-[580px]">
              <thead>
                <tr className="border-b border-border/50 bg-muted/20">
                  <th className="text-left py-2.5 px-4 font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground">Published</th>
                  <th className="text-left py-2.5 px-4 font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground w-1/2">Snippet</th>
                  <th className="text-left py-2.5 px-4 font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground">Source</th>
                  <th className="text-right py-2.5 px-4 font-mono text-[0.6rem] uppercase tracking-widest text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <tr key={i} className="border-b border-border/30">
                      {[24, "full", 32, 20].map((w, j) => (
                        <td key={j} className="py-3 px-4"><Skeleton className={`h-4 w-${w} opacity-10`} /></td>
                      ))}
                    </tr>
                  ))
                ) : events?.length === 0 ? (
                  <tr><td colSpan={4} className="text-center py-12 text-muted-foreground text-sm">No intelligence events recorded.</td></tr>
                ) : (
                  events?.map((event) => (
                    <tr key={event.id} className="border-b border-border/25 hover:bg-muted/15 transition-colors last:border-0">
                      <td className="py-3 px-4 font-mono text-xs text-muted-foreground whitespace-nowrap">{new Date(event.datePublished).toLocaleDateString()}</td>
                      <td className="py-3 px-4"><div className="line-clamp-2 text-xs text-muted-foreground leading-relaxed">{event.rawText}</div></td>
                      <td className="py-3 px-4">
                        <a href={event.sourceUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs text-primary hover:underline font-mono whitespace-nowrap">
                          Source <ExternalLink className="h-3 w-3" />
                        </a>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <StatusBadge status={event.status} />
                      </td>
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
                  <Skeleton className="h-4 w-24 opacity-10" />
                  <Skeleton className="h-8 w-full opacity-10" />
                </div>
              ))
            ) : events?.length === 0 ? (
              <div className="text-center py-10 text-muted-foreground text-sm">No intelligence events recorded.</div>
            ) : (
              events?.map((event) => (
                <div key={event.id} className="p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-muted-foreground">{new Date(event.datePublished).toLocaleDateString()}</span>
                    <StatusBadge status={event.status} />
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">{event.rawText}</p>
                  <a href={event.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-primary hover:underline font-mono">
                    Source <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const isProcessed = status === "processed";
  return (
    <Badge variant="outline" className={
      isProcessed
        ? "bg-green-500/10 text-green-500 border-green-500/20 font-mono text-[0.58rem] uppercase tracking-widest"
        : "bg-yellow-500/10 text-yellow-500 border-yellow-500/20 font-mono text-[0.58rem] uppercase tracking-widest"
    }>
      {status}
    </Badge>
  );
}
