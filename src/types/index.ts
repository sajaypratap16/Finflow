export type RiskLevel = "low" | "medium" | "high";

export type MemoryType =
  | "salary_delay"
  | "promised_payment"
  | "missed_commitment"
  | "installment_request";

export interface PaymentRecord {
  id: string;
  date: string;
  amount: number;
  status: "completed" | "partial" | "missed";
  note?: string;
}

export interface ConversationMessage {
  id: string;
  role: "agent" | "borrower";
  content: string;
  timestamp: string;
}

export interface Memory {
  id: string;
  type: MemoryType;
  title: string;
  description: string;
  date: string;
  sentiment: "positive" | "neutral" | "negative";
}

export interface AgentInsights {
  preferredContactTime: string;
  mostCommonObjection: string;
  recommendedStrategy: string;
  responseRate: number;
}

export interface Borrower {
  id: string;
  name: string;
  email: string;
  phone: string;
  loanAmount: number;
  outstanding: number;
  dueDate: string;
  lastPaymentDate: string;
  riskScore: number;
  riskLevel: RiskLevel;
  recoveryProbability: number;
  paymentHistory: PaymentRecord[];
  conversations: ConversationMessage[];
  memories: Memory[];
  insights: AgentInsights;
}

export interface Activity {
  id: string;
  borrowerId: string;
  borrowerName: string;
  type: "payment" | "call" | "promise" | "missed" | "chat";
  description: string;
  timestamp: string;
  amount?: number;
}

export interface DashboardStats {
  totalBorrowers: number;
  outstandingAmount: number;
  recoveryRate: number;
  highRiskAccounts: number;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: string;
}
