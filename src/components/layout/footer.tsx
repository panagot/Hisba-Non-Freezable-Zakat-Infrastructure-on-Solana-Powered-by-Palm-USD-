import Link from "next/link";
import { Logo } from "@/components/hisba/logo";
import { FileText, ShieldCheck } from "lucide-react";

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844a9.59 9.59 0 012.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

const groups = [
  {
    title: "Product",
    links: [
      { label: "Calculate Zakat", href: "/calculate" },
      { label: "Recipients", href: "/distribute" },
      { label: "Dashboard", href: "/dashboard" },
      { label: "Transparency", href: "/transparency" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "About Hisba", href: "/about" },
      { label: "Shariah Board", href: "/about#shariah" },
      { label: "FAQ", href: "/about#faq" },
      { label: "Pitch Deck (PDF)", href: "/deck" },
    ],
  },
  {
    title: "Built on",
    links: [
      { label: "Palm USD (PUSD)", href: "https://www.palmusd.com/", external: true },
      { label: "Solana SPL Token", href: "https://solana.com/", external: true },
      { label: "AAOIFI Standards", href: "#", external: true },
      { label: "Wallet Standard", href: "#", external: true },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--background-elev)]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[var(--foreground-muted)]">
              Hisba is non-freezable Zakat infrastructure built on Solana, powered by Palm USD —
              the Shariah-compliant digital dollar built in the Gulf.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--gold)]/30 bg-[var(--gold-soft)] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--gold)]">
                <ShieldCheck className="h-3 w-3" /> Shariah Reviewed
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--primary)]/30 bg-[var(--primary-soft)] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--primary)]">
                Non-Freezable
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--foreground-muted)]">
                AAOIFI · ISAE 3000
              </span>
            </div>
            <div className="mt-7 flex items-center gap-2">
              <a
                href="#"
                className="rounded-md border border-[var(--border)] p-2 text-[var(--foreground-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--foreground)]"
              >
                <TwitterIcon className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="rounded-md border border-[var(--border)] p-2 text-[var(--foreground-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--foreground)]"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href="/deck"
                aria-label="Open pitch deck"
                className="rounded-md border border-[var(--border)] p-2 text-[var(--foreground-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--foreground)]"
              >
                <FileText className="h-4 w-4" />
              </a>
            </div>
          </div>

          {groups.map((group) => (
            <div key={group.title} className="lg:col-span-2">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--foreground-dim)]">
                {group.title}
              </p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[13px] text-[var(--foreground-muted)] transition-colors hover:text-[var(--foreground)]"
                      target={"external" in link && link.external ? "_blank" : undefined}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start gap-3 border-t border-[var(--border)] pt-8 text-xs text-[var(--foreground-dim)] sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono">
            © {new Date().getFullYear()} Hisba Protocol · Submitted to the Frontier Hackathon · Palm USD Track
          </p>
          <p className="flex items-center gap-3">
            <span>Devnet · v0.1.0</span>
            <span className="h-1 w-1 rounded-full bg-[var(--foreground-dim)]" />
            <span>Built in Dubai · Open Source</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
