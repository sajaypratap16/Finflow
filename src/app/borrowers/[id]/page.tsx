import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, IndianRupee, Calendar, Phone, Mail } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { RecoveryChat } from "@/components/chat/recovery-chat";
import {
  AgentInsightsPanel,
  MemoryTimeline,
} from "@/components/borrowers/memory-timeline";
import { RiskBadge, RecoveryBadge } from "@/components/borrowers/risk-badge";
import { GlassCard } from "@/components/ui/glass-card";
import { Separator } from "@/components/ui/separator";
import { getBorrowerById, formatCurrency, formatDate } from "@/lib/data/borrowers";

interface BorrowerDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function BorrowerDetailPage({ params }: BorrowerDetailPageProps) {
  const { id } = await params;
  const borrower = getBorrowerById(id);

  if (!borrower) {
    notFound();
  }

  const initials = borrower.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <AppShell>
      <div className="space-y-6">
        <Link
          href="/borrowers"
          className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Borrowers
        </Link>

        <GlassCard glow="indigo" className="p-6">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-xl font-bold shadow-lg shadow-indigo-500/25">
                {initials}
              </div>
              <div>
                <h1 className="text-2xl font-bold">{borrower.name}</h1>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <RiskBadge level={borrower.riskLevel} score={borrower.riskScore} />
                  <RecoveryBadge probability={borrower.recoveryProbability} />
                </div>
                <div className="mt-3 flex flex-wrap gap-4 text-sm text-white/50">
                  <span className="flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5" />
                    {borrower.email}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5" />
                    {borrower.phone}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs text-white/40">Loan Amount</p>
                <p className="mt-1 font-semibold">{formatCurrency(borrower.loanAmount)}</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs text-white/40">Outstanding</p>
                <p className="mt-1 font-semibold text-rose-300">
                  {formatCurrency(borrower.outstanding)}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs text-white/40">Due Date</p>
                <p className="mt-1 font-semibold">{formatDate(borrower.dueDate)}</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs text-white/40">Last Payment</p>
                <p className="mt-1 font-semibold">{formatDate(borrower.lastPaymentDate)}</p>
              </div>
            </div>
          </div>
        </GlassCard>

        <div className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <RecoveryChat borrower={borrower} />
          </div>
          <div className="space-y-6 lg:col-span-2">
            <MemoryTimeline memories={borrower.memories} />
          </div>
        </div>

        <Separator className="bg-white/10" />

        <AgentInsightsPanel insights={borrower.insights} />

        <GlassCard className="p-5">
          <h3 className="mb-4 flex items-center gap-2 font-semibold">
            <IndianRupee className="h-4 w-4 text-white/50" />
            Payment History
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-left text-white/40">
                  <th className="pb-3 pr-4 font-medium">Date</th>
                  <th className="pb-3 pr-4 font-medium">Amount</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {borrower.paymentHistory.map((payment) => (
                  <tr key={payment.id} className="border-b border-white/5">
                    <td className="py-3 pr-4">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-white/30" />
                        {formatDate(payment.date)}
                      </span>
                    </td>
                    <td className="py-3 pr-4 font-medium">
                      {payment.amount > 0 ? formatCurrency(payment.amount) : "—"}
                    </td>
                    <td className="py-3">
                      <span
                        className={
                          payment.status === "completed"
                            ? "text-emerald-400"
                            : payment.status === "partial"
                              ? "text-amber-400"
                              : "text-rose-400"
                        }
                      >
                        {payment.status}
                        {payment.note && (
                          <span className="ml-2 text-white/30">· {payment.note}</span>
                        )}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </div>
    </AppShell>
  );
}
