import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glow?: "indigo" | "violet" | "emerald" | "amber" | "rose" | "none";
}

const glowStyles = {
  indigo: "before:bg-indigo-500/20",
  violet: "before:bg-violet-500/20",
  emerald: "before:bg-emerald-500/20",
  amber: "before:bg-amber-500/20",
  rose: "before:bg-rose-500/20",
  none: "",
};

export function GlassCard({ children, className, glow = "none" }: GlassCardProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl",
        glow !== "none" &&
          "before:pointer-events-none before:absolute before:-inset-px before:rounded-2xl before:opacity-50",
        glow !== "none" && glowStyles[glow],
        className
      )}
    >
      {children}
    </div>
  );
}

interface KpiCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: React.ReactNode;
  trend?: { value: string; positive: boolean };
  glow?: GlassCardProps["glow"];
}

export function KpiCard({ title, value, subtitle, icon, trend, glow }: KpiCardProps) {
  return (
    <GlassCard glow={glow} className="p-6">
      <div className="flex items-start justify-between">
        <div className="space-y-3">
          <p className="text-sm font-medium text-white/50">{title}</p>
          <p className="text-3xl font-bold tracking-tight">{value}</p>
          {subtitle && <p className="text-xs text-white/40">{subtitle}</p>}
          {trend && (
            <p
              className={cn(
                "text-xs font-medium",
                trend.positive ? "text-emerald-400" : "text-rose-400"
              )}
            >
              {trend.positive ? "↑" : "↓"} {trend.value}
            </p>
          )}
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-white/70">
          {icon}
        </div>
      </div>
    </GlassCard>
  );
}
