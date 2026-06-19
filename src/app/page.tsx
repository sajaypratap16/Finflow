import { AppShell } from "@/components/layout/app-shell";
import { KpiCard } from "@/components/ui/glass-card";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import { BorrowerCard } from "@/components/borrowers/borrower-card";
import {
  borrowers,
  getDashboardStats,
  formatCurrency,
  recentActivities,
} from "@/lib/data/borrowers";
import {
  Users,
  IndianRupee,
  TrendingUp,
  AlertTriangle,
} from "lucide-react";

export default function DashboardPage() {
  const stats = getDashboardStats();
  const highRiskBorrowers = borrowers.filter((b) => b.riskLevel === "high");

  return (
    <AppShell>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Recovery Dashboard</h1>
          <p className="mt-1 text-white/50">
            AI-powered collections overview — learning from every borrower interaction
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KpiCard
            title="Total Borrowers"
            value={String(stats.totalBorrowers)}
            subtitle="Active accounts in portfolio"
            icon={<Users className="h-5 w-5" />}
            glow="indigo"
            trend={{ value: "2 new this month", positive: true }}
          />
          <KpiCard
            title="Outstanding Amount"
            value={formatCurrency(stats.outstandingAmount)}
            subtitle="Total receivables"
            icon={<IndianRupee className="h-5 w-5" />}
            glow="violet"
          />
          <KpiCard
            title="Recovery Rate"
            value={`${stats.recoveryRate}%`}
            subtitle="Avg. recovery probability"
            icon={<TrendingUp className="h-5 w-5" />}
            glow="emerald"
            trend={{ value: "4% vs last month", positive: true }}
          />
          <KpiCard
            title="High Risk Accounts"
            value={String(stats.highRiskAccounts)}
            subtitle="Require immediate attention"
            icon={<AlertTriangle className="h-5 w-5" />}
            glow="rose"
            trend={{ value: "1 escalated", positive: false }}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="mb-4 text-lg font-semibold">High Priority Borrowers</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {highRiskBorrowers.map((borrower) => (
                <BorrowerCard key={borrower.id} borrower={borrower} />
              ))}
            </div>
          </div>
          <div>
            <ActivityFeed activities={recentActivities} />
          </div>
        </div>
      </div>
    </AppShell>
  );
}
