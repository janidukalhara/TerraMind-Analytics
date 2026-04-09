import { useState } from "react";
import { useTriggerAnalysis } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Terminal, Cpu, Loader2, ArrowRight } from "lucide-react";
import { ModelBadge } from "@/components/badges";

export default function TestEngine() {
  const [text, setText] = useState("");
  const [zone, setZone] = useState("");
  const analysisMutation = useTriggerAnalysis();

  const handleAnalyze = () => {
    if (!text.trim()) return;
    analysisMutation.mutate({ text, municipalityZone: zone || undefined });
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
          <Terminal className="h-8 w-8 text-primary" />
          AI Engine Test Lab
        </h1>
        <p className="text-muted-foreground mt-1">Direct access to the prediction models. Paste intelligence reports to test extraction.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-card/50 backdrop-blur border-border/50 flex flex-col h-full">
          <CardHeader>
            <CardTitle className="font-mono text-sm uppercase tracking-wider text-muted-foreground flex items-center gap-2">
              <Terminal className="h-4 w-4" /> Input Payload
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col gap-4">
            <div className="space-y-2">
              <label className="text-xs font-mono uppercase text-muted-foreground">Source Text (News/Event)</label>
              <Textarea 
                placeholder="Enter event details, e.g., 'A major festival is happening in Colombo Central next week expecting 50,000 people...'"
                className="min-h-[250px] font-mono text-sm bg-background border-border/50 resize-none focus-visible:ring-primary/50"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-mono uppercase text-muted-foreground">Optional: Force Zone</label>
              <Input 
                placeholder="e.g. Colombo Central" 
                className="bg-background border-border/50 font-mono text-sm focus-visible:ring-primary/50"
                value={zone}
                onChange={(e) => setZone(e.target.value)}
              />
            </div>
            <Button 
              className="w-full mt-auto font-mono uppercase tracking-widest text-xs h-12"
              onClick={handleAnalyze}
              disabled={!text.trim() || analysisMutation.isPending}
            >
              {analysisMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing Intelligence
                </>
              ) : (
                <>
                  Run AI Analysis <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-card/50 backdrop-blur border-border/50 relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
          <CardHeader>
            <CardTitle className="font-mono text-sm uppercase tracking-wider text-primary flex items-center gap-2">
              <Cpu className="h-4 w-4" /> Output Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            {analysisMutation.isPending && (
              <div className="flex flex-col items-center justify-center h-[300px] text-primary">
                <Loader2 className="h-8 w-8 animate-spin mb-4" />
                <div className="font-mono text-xs uppercase animate-pulse">Running NLP Extraction...</div>
              </div>
            )}
            
            {!analysisMutation.isPending && !analysisMutation.data && (
              <div className="flex items-center justify-center h-[300px] text-muted-foreground font-mono text-sm border border-dashed border-border/50 rounded-md">
                Awaiting input payload...
              </div>
            )}

            {!analysisMutation.isPending && analysisMutation.data && (
              <div className="space-y-6 relative z-10">
                <div className="grid grid-cols-2 gap-4">
                  <ResultField label="Predicted Zone" value={analysisMutation.data.predictedZone} />
                  <ResultField label="Target Date" value={new Date(analysisMutation.data.targetDate).toLocaleDateString()} />
                  <ResultField label="Waste Type" value={analysisMutation.data.wasteType} />
                  <ResultField 
                    label="Surge Percentage" 
                    value={`+${analysisMutation.data.surgePercentage}%`} 
                    valueClass="text-red-500 font-bold"
                  />
                  <ResultField 
                    label="Confidence" 
                    value={`${Math.round(analysisMutation.data.confidenceScore * 100)}%`} 
                    valueClass="text-primary"
                  />
                  <div className="flex flex-col gap-1">
                    <span className="text-[0.65rem] font-mono uppercase text-muted-foreground tracking-wider">Model Used</span>
                    <div>
                      <ModelBadge model={analysisMutation.data.modelUsed} />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-border/50">
                  <span className="text-[0.65rem] font-mono uppercase text-muted-foreground tracking-wider block mb-2">Raw JSON Payload</span>
                  <pre className="bg-background p-4 rounded-md text-[0.7rem] font-mono text-muted-foreground overflow-auto max-h-[150px] border border-border/50">
                    {JSON.stringify(analysisMutation.data, null, 2)}
                  </pre>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function ResultField({ label, value, valueClass = "text-foreground" }: { label: string, value: string | number, valueClass?: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-[0.65rem] font-mono uppercase text-muted-foreground tracking-wider">{label}</span>
      <span className={`font-mono text-sm ${valueClass}`}>{value}</span>
    </div>
  );
}
