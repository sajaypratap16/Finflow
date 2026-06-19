import type { Activity, Borrower, DashboardStats } from "@/types";

export const borrowers: Borrower[] = [
  {
    id: "rahul-sharma",
    name: "Rahul Sharma",
    email: "rahul.sharma@gmail.com",
    phone: "+91 98765 43210",
    loanAmount: 250000,
    outstanding: 87500,
    dueDate: "2026-06-15",
    lastPaymentDate: "2026-03-28",
    riskScore: 72,
    riskLevel: "high",
    recoveryProbability: 58,
    paymentHistory: [
      { id: "p1", date: "2025-09-15", amount: 12500, status: "completed" },
      { id: "p2", date: "2025-10-15", amount: 12500, status: "completed" },
      { id: "p3", date: "2025-11-15", amount: 12500, status: "completed" },
      { id: "p4", date: "2025-12-15", amount: 6250, status: "partial", note: "Paid half due to salary delay" },
      { id: "p5", date: "2026-01-15", amount: 0, status: "missed", note: "No payment received" },
      { id: "p6", date: "2026-02-15", amount: 10000, status: "partial" },
      { id: "p7", date: "2026-03-28", amount: 15000, status: "partial", note: "Promised full payment next cycle" },
    ],
    conversations: [
      { id: "c1", role: "agent", content: "Hi Rahul, this is FinFlow regarding your overdue EMI of ₹12,500.", timestamp: "2026-01-16T20:00:00Z" },
      { id: "c2", role: "borrower", content: "My salary was delayed this month. I can pay by end of January.", timestamp: "2026-01-16T20:05:00Z" },
      { id: "c3", role: "agent", content: "Understood. I'll note that and follow up on Jan 31.", timestamp: "2026-01-16T20:06:00Z" },
    ],
    memories: [
      { id: "m1", type: "salary_delay", title: "Salary Delay", description: "Rahul cited delayed salary from employer TechNova in January 2026 as reason for partial payment.", date: "2026-01-16", sentiment: "neutral" },
      { id: "m2", type: "promised_payment", title: "Promised Full Payment", description: "Committed to clearing full EMI by March 31, 2026 after receiving salary.", date: "2026-03-28", sentiment: "positive" },
      { id: "m3", type: "missed_commitment", title: "Missed January Commitment", description: "Failed to pay promised amount by Jan 31 despite salary delay excuse.", date: "2026-02-01", sentiment: "negative" },
      { id: "m4", type: "installment_request", title: "Installment Plan Request", description: "Requested splitting outstanding into 3 smaller installments during last call.", date: "2026-04-02", sentiment: "neutral" },
    ],
    insights: {
      preferredContactTime: "8 PM",
      mostCommonObjection: "Salary Delay",
      recommendedStrategy: "Installment plan",
      responseRate: 82,
    },
  },
  {
    id: "priya-verma",
    name: "Priya Verma",
    email: "priya.verma@outlook.com",
    phone: "+91 87654 32109",
    loanAmount: 180000,
    outstanding: 42000,
    dueDate: "2026-06-20",
    lastPaymentDate: "2026-04-10",
    riskScore: 35,
    riskLevel: "low",
    recoveryProbability: 89,
    paymentHistory: [
      { id: "p1", date: "2025-10-10", amount: 9000, status: "completed" },
      { id: "p2", date: "2025-11-10", amount: 9000, status: "completed" },
      { id: "p3", date: "2025-12-10", amount: 9000, status: "completed" },
      { id: "p4", date: "2026-01-10", amount: 9000, status: "completed" },
      { id: "p5", date: "2026-02-10", amount: 9000, status: "completed" },
      { id: "p6", date: "2026-03-10", amount: 9000, status: "completed" },
      { id: "p7", date: "2026-04-10", amount: 9000, status: "completed" },
    ],
    conversations: [
      { id: "c1", role: "agent", content: "Hi Priya, confirming your EMI of ₹9,000 was received. Thank you!", timestamp: "2026-04-10T14:00:00Z" },
      { id: "c2", role: "borrower", content: "Yes, paid via UPI. Please confirm receipt.", timestamp: "2026-04-10T14:02:00Z" },
    ],
    memories: [
      { id: "m1", type: "promised_payment", title: "Consistent Payer", description: "Priya has maintained on-time payments for 6 consecutive months.", date: "2026-04-10", sentiment: "positive" },
      { id: "m2", type: "salary_delay", title: "One-time Delay", description: "Mentioned minor salary delay in December but paid within 3 days.", date: "2025-12-13", sentiment: "neutral" },
    ],
    insights: {
      preferredContactTime: "2 PM",
      mostCommonObjection: "None",
      recommendedStrategy: "Maintain current schedule",
      responseRate: 95,
    },
  },
  {
    id: "aman-singh",
    name: "Aman Singh",
    email: "aman.singh@yahoo.com",
    phone: "+91 76543 21098",
    loanAmount: 320000,
    outstanding: 156000,
    dueDate: "2026-06-10",
    lastPaymentDate: "2026-02-05",
    riskScore: 85,
    riskLevel: "high",
    recoveryProbability: 42,
    paymentHistory: [
      { id: "p1", date: "2025-08-05", amount: 16000, status: "completed" },
      { id: "p2", date: "2025-09-05", amount: 16000, status: "completed" },
      { id: "p3", date: "2025-10-05", amount: 8000, status: "partial" },
      { id: "p4", date: "2025-11-05", amount: 0, status: "missed" },
      { id: "p5", date: "2025-12-05", amount: 0, status: "missed" },
      { id: "p6", date: "2026-01-05", amount: 5000, status: "partial" },
      { id: "p7", date: "2026-02-05", amount: 5000, status: "partial" },
    ],
    conversations: [
      { id: "c1", role: "agent", content: "Aman, your account is 90 days overdue. We need to discuss a recovery plan.", timestamp: "2026-03-01T20:00:00Z" },
      { id: "c2", role: "borrower", content: "Business slowdown. Can we do installments?", timestamp: "2026-03-01T20:08:00Z" },
      { id: "c3", role: "agent", content: "We can explore a structured installment plan. Let me prepare options.", timestamp: "2026-03-01T20:10:00Z" },
    ],
    memories: [
      { id: "m1", type: "installment_request", title: "Installment Plan Request", description: "Aman requested splitting ₹1,56,000 into monthly installments of ₹15,000.", date: "2026-03-01", sentiment: "neutral" },
      { id: "m2", type: "missed_commitment", title: "Multiple Missed EMIs", description: "Missed November and December 2025 payments without prior notice.", date: "2025-12-05", sentiment: "negative" },
      { id: "m3", type: "salary_delay", title: "Business Income Drop", description: "Cited 40% drop in freelance consulting income since October 2025.", date: "2026-01-05", sentiment: "negative" },
      { id: "m4", type: "promised_payment", title: "Partial Payment Promise", description: "Promised ₹10,000 by Feb 15 but only paid ₹5,000.", date: "2026-02-05", sentiment: "negative" },
    ],
    insights: {
      preferredContactTime: "8 PM",
      mostCommonObjection: "Business Slowdown",
      recommendedStrategy: "Structured installment plan",
      responseRate: 65,
    },
  },
  {
    id: "neha-kapoor",
    name: "Neha Kapoor",
    email: "neha.kapoor@gmail.com",
    phone: "+91 65432 10987",
    loanAmount: 150000,
    outstanding: 62500,
    dueDate: "2026-06-25",
    lastPaymentDate: "2026-03-15",
    riskScore: 58,
    riskLevel: "medium",
    recoveryProbability: 71,
    paymentHistory: [
      { id: "p1", date: "2025-09-15", amount: 7500, status: "completed" },
      { id: "p2", date: "2025-10-15", amount: 7500, status: "completed" },
      { id: "p3", date: "2025-11-15", amount: 7500, status: "completed" },
      { id: "p4", date: "2025-12-15", amount: 3750, status: "partial" },
      { id: "p5", date: "2026-01-15", amount: 7500, status: "completed" },
      { id: "p6", date: "2026-02-15", amount: 0, status: "missed" },
      { id: "p7", date: "2026-03-15", amount: 7500, status: "completed" },
    ],
    conversations: [
      { id: "c1", role: "agent", content: "Neha, we noticed a missed payment in February. Is everything okay?", timestamp: "2026-02-20T19:00:00Z" },
      { id: "c2", role: "borrower", content: "Medical emergency in family. Will catch up in March.", timestamp: "2026-02-20T19:05:00Z" },
    ],
    memories: [
      { id: "m1", type: "salary_delay", title: "Medical Emergency", description: "Neha cited family medical emergency in February affecting payment capacity.", date: "2026-02-20", sentiment: "neutral" },
      { id: "m2", type: "promised_payment", title: "March Catch-up", description: "Successfully paid full EMI in March as promised after medical situation.", date: "2026-03-15", sentiment: "positive" },
      { id: "m3", type: "installment_request", title: "Flexible Schedule", description: "Requested shifting EMI date to 25th of each month permanently.", date: "2026-04-01", sentiment: "neutral" },
    ],
    insights: {
      preferredContactTime: "7 PM",
      mostCommonObjection: "Medical Emergency",
      recommendedStrategy: "Flexible payment dates",
      responseRate: 78,
    },
  },
  {
    id: "arjun-mehta",
    name: "Arjun Mehta",
    email: "arjun.mehta@proton.me",
    phone: "+91 54321 09876",
    loanAmount: 200000,
    outstanding: 95000,
    dueDate: "2026-06-12",
    lastPaymentDate: "2026-04-05",
    riskScore: 48,
    riskLevel: "medium",
    recoveryProbability: 76,
    paymentHistory: [
      { id: "p1", date: "2025-10-05", amount: 10000, status: "completed" },
      { id: "p2", date: "2025-11-05", amount: 10000, status: "completed" },
      { id: "p3", date: "2025-12-05", amount: 10000, status: "completed" },
      { id: "p4", date: "2026-01-05", amount: 10000, status: "completed" },
      { id: "p5", date: "2026-02-05", amount: 5000, status: "partial" },
      { id: "p6", date: "2026-03-05", amount: 10000, status: "completed" },
      { id: "p7", date: "2026-04-05", amount: 10000, status: "completed" },
    ],
    conversations: [
      { id: "c1", role: "agent", content: "Arjun, thank you for resuming full payments in March.", timestamp: "2026-03-06T20:30:00Z" },
      { id: "c2", role: "borrower", content: "Yes, job change caused temporary cash flow issue. All sorted now.", timestamp: "2026-03-06T20:35:00Z" },
    ],
    memories: [
      { id: "m1", type: "salary_delay", title: "Job Transition", description: "Arjun changed jobs in January 2026 causing one partial payment in February.", date: "2026-02-05", sentiment: "neutral" },
      { id: "m2", type: "promised_payment", title: "Resumed Full Payments", description: "Confirmed stable income from new role and resumed full EMI from March.", date: "2026-03-05", sentiment: "positive" },
      { id: "m3", type: "missed_commitment", title: "February Partial", description: "Paid only 50% in February despite promising full amount by month end.", date: "2026-02-28", sentiment: "negative" },
    ],
    insights: {
      preferredContactTime: "8:30 PM",
      mostCommonObjection: "Job Change",
      recommendedStrategy: "Standard follow-up",
      responseRate: 88,
    },
  },
];

export const recentActivities: Activity[] = [
  { id: "a1", borrowerId: "rahul-sharma", borrowerName: "Rahul Sharma", type: "chat", description: "Requested installment plan for outstanding balance", timestamp: "2026-06-05T14:30:00Z" },
  { id: "a2", borrowerId: "priya-verma", borrowerName: "Priya Verma", type: "payment", description: "EMI payment received via UPI", timestamp: "2026-06-04T10:15:00Z", amount: 9000 },
  { id: "a3", borrowerId: "aman-singh", borrowerName: "Aman Singh", type: "missed", description: "Missed scheduled follow-up call", timestamp: "2026-06-03T20:00:00Z" },
  { id: "a4", borrowerId: "neha-kapoor", borrowerName: "Neha Kapoor", type: "promise", description: "Promised payment by June 10", timestamp: "2026-06-02T19:00:00Z" },
  { id: "a5", borrowerId: "arjun-mehta", borrowerName: "Arjun Mehta", type: "payment", description: "Full EMI payment received", timestamp: "2026-06-01T09:45:00Z", amount: 10000 },
  { id: "a6", borrowerId: "rahul-sharma", borrowerName: "Rahul Sharma", type: "call", description: "Recovery call completed — salary delay discussed", timestamp: "2026-05-30T20:00:00Z" },
];

export function getBorrowerById(id: string): Borrower | undefined {
  return borrowers.find((b) => b.id === id);
}

export function getDashboardStats(): DashboardStats {
  const totalBorrowers = borrowers.length;
  const outstandingAmount = borrowers.reduce((sum, b) => sum + b.outstanding, 0);
  const avgRecovery = borrowers.reduce((sum, b) => sum + b.recoveryProbability, 0) / totalBorrowers;
  const highRiskAccounts = borrowers.filter((b) => b.riskLevel === "high").length;

  return {
    totalBorrowers,
    outstandingAmount,
    recoveryRate: Math.round(avgRecovery),
    highRiskAccounts,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(dateStr));
}

export function formatRelativeTime(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffHours / 24);

  if (diffHours < 1) return "Just now";
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return formatDate(dateStr);
}
