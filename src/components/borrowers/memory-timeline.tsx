import {
  Clock,
  AlertTriangle,
  Handshake,
  CalendarClock,
  TrendingUp,
  MessageSquare,
  Target,
} from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { formatDate } from "@/lib/data/borrowers";
import { cn } from "@/lib/utils";
import type { Memory, MemoryType, AgentInsights } from "@/types";

const memoryIcons: Record<MemoryType, typeof Clock> = {
  salary_delay: Clock,
  promised_payment: Handshake,
  missed_commitment: AlertTriangle,
  installment_request: CalendarClock,
};

const memoryColors: Record<MemoryType, string> = {
  salary_delay: "from-amber-500/20 to-orange-500/10 border-amber-500/20 text-amber-400",
  promised_payment: "from-emerald-500/20 to-green-500/10 border-emerald-500/20 text-emerald-400",
  missed_commitment: "from-rose-500/20 to-red-500/10 border-rose-500/20 text-rose-400",
  installment_request: "from-indigo-500/20 to-violet-500/10 border-indigo-500/20 text-indigo-400",
};

const memoryLabels: Record<MemoryType, string> = {
  salary_delay: "Salary Delay",
  promised_payment: "Promised Payment",
  missed_commitment: "Missed Commitment",
  installment_request: "Installment Request",
};

interface MemoryTimelineProps {
  memories: Memory[];
}

export function MemoryTimeline({ memories }: MemoryTimelineProps) {
  return (
    <GlassCard className="p-5">
      <div className="mb-5 flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/20">
          <MessageSquare className="h-4 w-4 text-violet-400" />
        </div>
        <div>
          <h3 className="font-semibold">Memory Timeline</h3>
          <p className="text-xs text-white/40">{memories.length} learned interactions</p>
        </div>
      </div>

      <div className="space-y-3">
        {memories.map((memory, index) => {
          const Icon = memoryIcons[memory.type];
          return (
            <div
              key={memory.id}
              className={cn(
                "group relative overflow-hidden rounded-xl border bg-gradient-to-br p-4 transition-all hover:scale-[1.01]",
                memoryColors[memory.type]
              )}
            >
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-medium">{memory.title}</p>
                    <span className="shrink-0 text-xs text-white/40">
                      {formatDate(memory.date)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-white/50">{memoryLabels[memory.type]}</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {memory.description}
                  </p>
                </div>
              </div>
              {index < memories.length - 1 && (
                <div className="absolute -bottom-3 left-7 h-3 w-px bg-white/10" />
              )}
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}

interface AgentInsightsPanelProps {
  insights: AgentInsights;
}

export function AgentInsightsPanel({ insights }: AgentInsightsPanelProps) {
  const items = [
    {
      icon: Clock,
      label: "Preferred Contact Time",
      value: insights.preferredContactTime,
      color: "text-indigo-400 bg-indigo-500/15",
    },
    {
      icon: AlertTriangle,
      label: "Most Common Objection",
      value: insights.mostCommonObjection,
      color: "text-amber-400 bg-amber-500/15",
    },
    {
      icon: Target,
      label: "Recommended Strategy",
      value: insights.recommendedStrategy,
      color: "text-emerald-400 bg-emerald-500/15",
    },
    {
      icon: TrendingUp,
      label: "Response Rate",
      value: `${insights.responseRate}%`,
      color: "text-violet-400 bg-violet-500/15",
    },
  ];

  return (
    <GlassCard glow="indigo" className="p-5">
      <div className="mb-5 flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/20">
          <TrendingUp className="h-4 w-4 text-indigo-400" />
        </div>
        <div>
          <h3 className="font-semibold">Agent Learning Insights</h3>
          <p className="text-xs text-white/40">Adapted from interaction patterns</p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {items.map(({ icon: Icon, label, value, color }) => (
          <div
            key={label}
            className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
          >
            <div className="flex items-center gap-2">
              <div className={cn("flex h-7 w-7 items-center justify-center rounded-lg", color)}>
                <Icon className="h-3.5 w-3.5" />
              </div>
              <p className="text-xs text-white/40">{label}</p>
            </div>
            <p className="mt-2 text-lg font-semibold">{value}</p>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
