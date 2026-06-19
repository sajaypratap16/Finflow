import { AppShell } from "@/components/layout/app-shell";
import { BorrowerCard } from "@/components/borrowers/borrower-card";
import { borrowers } from "@/lib/data/borrowers";

export default function BorrowersPage() {
  return (
    <AppShell>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Borrowers</h1>
          <p className="mt-1 text-white/50">
            {borrowers.length} accounts — click to view profile and AI recovery chat
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {borrowers.map((borrower) => (
            <BorrowerCard key={borrower.id} borrower={borrower} />
          ))}
        </div>
      </div>
    </AppShell>
  );
}
