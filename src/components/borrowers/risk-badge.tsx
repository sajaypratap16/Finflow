import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { RiskLevel } from "@/types";

const riskStyles: Record<RiskLevel, string> = {
  low: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
  medium: "bg-amber-500/15 text-amber-400 border-amber-500/20",
  high: "bg-rose-500/15 text-rose-400 border-rose-500/20",
};

export function RiskBadge({ level, score }: { level: RiskLevel; score?: number }) {
  return (
    <Badge
      variant="outline"
      className={cn("capitalize font-medium", riskStyles[level])}
    >
      {level} risk{score !== undefined ? ` · ${score}` : ""}
    </Badge>
  );
}

export function RecoveryBadge({ probability }: { probability: number }) {
  const color =
    probability >= 80
      ? "text-emerald-400 bg-emerald-500/15 border-emerald-500/20"
      : probability >= 60
        ? "text-amber-400 bg-amber-500/15 border-amber-500/20"
        : "text-rose-400 bg-rose-500/15 border-rose-500/20";

  return (
    <Badge variant="outline" className={cn("font-medium", color)}>
      {probability}% recovery
    </Badge>
  );
}
