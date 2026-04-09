import { Badge } from "@/components/ui/badge";

export function RiskBadge({ level }: { level: string }) {
  const colors: Record<string, string> = {
    Low: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20 hover:bg-emerald-500/20",
    Medium: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20 hover:bg-yellow-500/20",
    High: "bg-orange-500/10 text-orange-500 border-orange-500/20 hover:bg-orange-500/20",
    Critical: "bg-red-500/10 text-red-500 border-red-500/20 hover:bg-red-500/20",
  };

  const bg = colors[level] || colors.Low;

  return (
    <Badge variant="outline" className={`${bg} font-mono uppercase text-[0.65rem] tracking-wider px-2 py-0.5`}>
      {level}
    </Badge>
  );
}

export function ModelBadge({ model }: { model: string }) {
  const isGemini = model === "Gemini";
  return (
    <Badge variant="outline" className={
      isGemini 
        ? "bg-blue-500/10 text-blue-400 border-blue-500/20" 
        : "bg-slate-500/10 text-slate-400 border-slate-500/20"
    }>
      {model}
    </Badge>
  );
}
