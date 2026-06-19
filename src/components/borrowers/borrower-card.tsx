import Link from "next/link";
import { ChevronRight, IndianRupee, Calendar, TrendingUp } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { RiskBadge, RecoveryBadge } from "@/components/borrowers/risk-badge";
import { formatCurrency, formatDate } from "@/lib/data/borrowers";
import type { Borrower } from "@/types";

interface BorrowerCardProps {
  borrower: Borrower;
}

export function BorrowerCard({ borrower }: BorrowerCardProps) {
  const initials = borrower.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <Link href={`/borrowers/${borrower.id}`}>
      <GlassCard className="group p-5 transition-all hover:border-white/20 hover:bg-white/[0.06]">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/30 to-violet-500/30 text-sm font-semibold">
              {initials}
            </div>
            <div>
              <h3 className="font-semibold group-hover:text-indigo-300 transition-colors">
                {borrower.name}
              </h3>
              <p className="text-xs text-white/40">{borrower.phone}</p>
            </div>
          </div>
          <ChevronRight className="h-5 w-5 text-white/20 transition-transform group-hover:translate-x-0.5 group-hover:text-white/40" />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-white/[0.03] p-3">
            <div className="flex items-center gap-1.5 text-xs text-white/40">
              <IndianRupee className="h-3 w-3" />
              Outstanding
            </div>
            <p className="mt-1 font-semibold">{formatCurrency(borrower.outstanding)}</p>
          </div>
          <div className="rounded-lg bg-white/[0.03] p-3">
            <div className="flex items-center gap-1.5 text-xs text-white/40">
              <Calendar className="h-3 w-3" />
              Last Payment
            </div>
            <p className="mt-1 text-sm font-medium">{formatDate(borrower.lastPaymentDate)}</p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <RiskBadge level={borrower.riskLevel} score={borrower.riskScore} />
          <RecoveryBadge probability={borrower.recoveryProbability} />
        </div>

        <div className="mt-3 flex items-center gap-1.5 text-xs text-white/30">
          <TrendingUp className="h-3 w-3" />
          Due {formatDate(borrower.dueDate)}
        </div>
      </GlassCard>
    </Link>
  );
}
