import Link from "next/link";
import { ArrowRight, Handshake, CreditCard, MessageCircle, AlertCircle, PhoneCall } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { formatCurrency, formatRelativeTime } from "@/lib/data/borrowers";
import { cn } from "@/lib/utils";
import type { Activity } from "@/types";

const activityIcons = {
  payment: CreditCard,
  call: PhoneCall,
  promise: Handshake,
  missed: AlertCircle,
  chat: MessageCircle,
};

const activityColors = {
  payment: "text-emerald-400 bg-emerald-500/15",
  call: "text-indigo-400 bg-indigo-500/15",
  promise: "text-amber-400 bg-amber-500/15",
  missed: "text-rose-400 bg-rose-500/15",
  chat: "text-violet-400 bg-violet-500/15",
};

interface ActivityFeedProps {
  activities: Activity[];
}

export function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <GlassCard className="p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-semibold">Recent Activities</h3>
        <Link
          href="/borrowers"
          className="flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300"
        >
          View all <ArrowRight className="h-3 w-3" />
        </Link>
      </div>

      <div className="space-y-3">
        {activities.map((activity) => {
          const Icon = activityIcons[activity.type];
          return (
            <Link
              key={activity.id}
              href={`/borrowers/${activity.borrowerId}`}
              className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-white/[0.04]"
            >
              <div
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                  activityColors[activity.type]
                )}
              >
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-medium">{activity.borrowerName}</p>
                  <span className="shrink-0 text-xs text-white/30">
                    {formatRelativeTime(activity.timestamp)}
                  </span>
                </div>
                <p className="mt-0.5 text-sm text-white/50">{activity.description}</p>
                {activity.amount && (
                  <p className="mt-1 text-xs font-medium text-emerald-400">
                    {formatCurrency(activity.amount)}
                  </p>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </GlassCard>
  );
}
