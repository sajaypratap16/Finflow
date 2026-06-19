import Link from "next/link";
import { AppShell } from "@/components/layout/app-shell";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <AppShell>
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <h1 className="text-4xl font-bold">404</h1>
        <p className="mt-2 text-white/50">Borrower not found</p>
        <Link
          href="/borrowers"
          className={cn(buttonVariants(), "mt-6 bg-indigo-600 hover:bg-indigo-500")}
        >
          Back to Borrowers
        </Link>
      </div>
    </AppShell>
  );
}
