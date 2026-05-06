import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";

export default function DeckPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--background-elev)] px-3 py-2 text-sm text-[var(--foreground-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--foreground)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to site
        </Link>

        <a
          href="/Hisba-12-slide-deck.pdf"
          className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--background-elev)] px-3 py-2 text-sm text-[var(--foreground-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--foreground)]"
        >
          Open raw PDF
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>

      <div className="surface overflow-hidden">
        <iframe
          src="/Hisba-12-slide-deck.pdf"
          title="Hisba Pitch Deck PDF"
          className="h-[82vh] w-full"
        />
      </div>
    </div>
  );
}

