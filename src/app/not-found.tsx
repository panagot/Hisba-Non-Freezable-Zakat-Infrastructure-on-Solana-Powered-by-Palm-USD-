import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center gap-6 px-4 text-center sm:px-6">
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--gold)]">
        § 404 · Off the Sirat
      </p>
      <h1 className="font-serif text-6xl leading-[1.05] tracking-tight text-balance text-[var(--foreground)] sm:text-7xl">
        That page <em className="italic">isn't on the ledger.</em>
      </h1>
      <p className="max-w-xl text-base leading-relaxed text-[var(--foreground-muted)]">
        The link you followed doesn't exist on Hisba. Every other page is, and remains, exactly where
        you left it.
      </p>
      <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
        <Button asChild>
          <Link href="/">
            <Home className="h-4 w-4" />
            Back to landing
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/calculate">
            <ArrowLeft className="h-4 w-4" />
            Calculate Zakat
          </Link>
        </Button>
      </div>
    </div>
  );
}
