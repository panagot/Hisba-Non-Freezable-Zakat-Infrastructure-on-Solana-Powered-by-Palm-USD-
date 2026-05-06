"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Globe2,
  Lock,
  Zap,
  FileSignature,
  Heart,
  Users,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LogoMark } from "@/components/hisba/logo";
import { CountUp } from "@/components/hisba/count-up";
import { ASNAF_CATEGORIES } from "@/lib/constants";
import { PARTNERS, PROTOCOL_STATS, RECIPIENTS, RECENT_ACTIVITY } from "@/lib/mock-data";
import { formatPUSD } from "@/lib/utils";
import { SectionHeader } from "@/components/hisba/section-header";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <ComparisonSection />
      <PrinciplesSection />
      <HowItWorks />
      <ZakatReceiptShowcase />
      <AsnafGrid />
      <LiveActivity />
      <Partners />
      <CallToAction />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-[var(--primary-glow)] blur-[140px]" />
      <div className="pointer-events-none absolute -top-40 left-0 h-[400px] w-[400px] rounded-full bg-[var(--gold-soft)] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 sm:pt-28 lg:px-8 lg:pb-28 lg:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col items-start gap-6"
        >
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="gold">
              <Sparkles className="h-3 w-3" />
              Frontier Hackathon · Palm USD Track
            </Badge>
            <span className="label-marker">Live on Solana Devnet</span>
          </div>

          <h1 className="font-serif text-[44px] leading-[1.02] tracking-tight text-balance text-[var(--foreground)] sm:text-[64px] md:text-[80px] lg:text-[92px] max-w-5xl">
            Pay your <span className="gradient-text-gold italic">Zakat</span>
            <br />
            in <span className="font-mono text-[0.85em] font-light text-[var(--primary)]">30 seconds.</span>
            <br />
            <span className="text-[var(--foreground-muted)]">Prove it forever.</span>
          </h1>

          <p className="max-w-2xl text-lg leading-relaxed text-[var(--foreground-muted)]">
            Hisba is the non-freezable Zakat protocol on Solana. Calculate your obligation against Shariah-pure
            <em className="font-serif italic text-[var(--gold)]"> nisab</em>, distribute directly to verified
            recipients across the eight Quranic categories, and receive an immutable on-chain receipt.
            Powered by <a href="https://www.palmusd.com" target="_blank" className="underline decoration-dotted underline-offset-4 hover:text-[var(--foreground)]">Palm USD</a> — the digital dollar built in the Gulf.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button size="lg" asChild>
              <Link href="/calculate">
                Calculate my Zakat <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/distribute">Browse recipients</Link>
            </Button>
            <span className="ml-2 hidden items-center gap-2 text-xs text-[var(--foreground-dim)] sm:inline-flex">
              <CheckCircle2 className="h-3.5 w-3.5 text-[var(--primary)]" />
              No custody · 0% protocol fee · 100% transparent
            </span>
          </div>

          <div className="grid w-full max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--border)] sm:grid-cols-4 mt-8">
            <HeroStat
              label="Distributed"
              value={
                <CountUp
                  value={PROTOCOL_STATS.totalDistributed}
                  compact
                  duration={1800}
                  liveIncrement={47.5}
                />
              }
              unit="PUSD"
            />
            <HeroStat
              label="Beneficiaries"
              value={
                <CountUp
                  value={PROTOCOL_STATS.totalBeneficiaries}
                  compact
                  duration={1600}
                />
              }
              unit="people"
            />
            <HeroStat
              label="Settlement"
              value={<CountUp value={PROTOCOL_STATS.avgSettlementSeconds} decimals={1} suffix="s" duration={1200} />}
              unit="median"
            />
            <HeroStat label="Protocol fee" value="0" unit="bps · always" accent />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function HeroStat({
  label,
  value,
  unit,
  accent,
}: {
  label: string;
  value: React.ReactNode;
  unit: string;
  accent?: boolean;
}) {
  return (
    <div className="bg-[var(--background-elev)] p-5">
      <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--foreground-dim)]">
        {label}
      </p>
      <p
        className={
          "mt-2 font-mono text-2xl font-medium tabular-nums " +
          (accent ? "text-[var(--gold)]" : "text-[var(--foreground)]")
        }
      >
        {value} <span className="text-xs font-normal text-[var(--foreground-muted)]">{unit}</span>
      </p>
    </div>
  );
}

function Marquee() {
  const items = [
    "100% backed AED + SAR",
    "Non-freezable by construction",
    "Shariah-compliant reserves",
    "AAOIFI ISAE 3000 attested",
    "0% protocol fee",
    "Solana sub-second finality",
    "Immutable receipt PDAs",
    "Eight Quranic asnaf categories",
  ];
  return (
    <div className="border-y border-[var(--border)] bg-[var(--background-elev)]/60 py-4 overflow-hidden">
      <div className="flex w-max min-w-full animate-[marquee_40s_linear_infinite] items-center gap-8 whitespace-nowrap will-change-transform">
        {[...items, ...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-3 text-xs text-[var(--foreground-muted)]">
            <span className="text-[var(--gold)]">§</span>
            <span className="uppercase tracking-[0.18em]">{t}</span>
          </span>
        ))}
      </div>
      <style jsx>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-33.33%); }
        }
      `}</style>
    </div>
  );
}

function ComparisonSection() {
  const rows: Array<{
    label: string;
    pusd: { v: string | boolean; tone: "ok" | "no" | "neutral" };
    usdc: { v: string | boolean; tone: "ok" | "no" | "neutral" };
    usdt: { v: string | boolean; tone: "ok" | "no" | "neutral" };
  }> = [
    { label: "Non-freezable contract", pusd: { v: true, tone: "ok" }, usdc: { v: false, tone: "no" }, usdt: { v: false, tone: "no" } },
    { label: "No blacklist function", pusd: { v: true, tone: "ok" }, usdc: { v: false, tone: "no" }, usdt: { v: false, tone: "no" } },
    { label: "Shariah-compliant reserves", pusd: { v: "AED + SAR · Murabaha · Sukuk", tone: "ok" }, usdc: { v: "US Treasuries (riba)", tone: "no" }, usdt: { v: "Mixed (riba)", tone: "no" } },
    { label: "Reserve attestation", pusd: { v: "ISAE 3000 · monthly", tone: "ok" }, usdc: { v: "Monthly", tone: "ok" }, usdt: { v: "Quarterly", tone: "neutral" } },
    { label: "Settles 24/7/365", pusd: { v: true, tone: "ok" }, usdc: { v: true, tone: "ok" }, usdt: { v: true, tone: "ok" } },
    { label: "Native on Solana", pusd: { v: true, tone: "ok" }, usdc: { v: true, tone: "ok" }, usdt: { v: true, tone: "ok" } },
    { label: "Built in the Gulf", pusd: { v: true, tone: "ok" }, usdc: { v: false, tone: "neutral" }, usdt: { v: false, tone: "neutral" } },
    { label: "Suitable for Zakat by design", pusd: { v: true, tone: "ok" }, usdc: { v: false, tone: "no" }, usdt: { v: false, tone: "no" } },
  ];

  return (
    <section className="border-y border-[var(--border)] bg-[var(--background-elev)]/30">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeader
          marker="Why PUSD"
          title={
            <>
              The only stablecoin <em className="italic">a Zakat protocol can use.</em>
            </>
          }
          description="Zakat is theologically incompatible with most stablecoins. Reserves must be Shariah-compliant. Funds must be unblockable between giver and recipient. Only PUSD meets both bars."
        />

        <div className="mt-12 surface overflow-x-auto">
          <div className="min-w-[640px]">
            <div className="grid grid-cols-[1.6fr_1fr_1fr_1fr] items-center border-b border-[var(--border)] bg-[var(--background-elev-2)] px-4 py-4 sm:px-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--foreground-dim)]">
                Property
              </p>
              <p className="text-center">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--primary-soft)] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--primary)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--primary)]" /> PUSD
                </span>
              </p>
              <p className="text-center font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--foreground-dim)]">
                USDC
              </p>
              <p className="text-center font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--foreground-dim)]">
                USDT
              </p>
            </div>
            {rows.map((row, i) => (
              <div
                key={i}
                className="grid grid-cols-[1.6fr_1fr_1fr_1fr] items-center gap-2 border-b border-[var(--border)] px-4 py-4 last:border-b-0 sm:px-6"
              >
                <p className="text-sm text-[var(--foreground)]">{row.label}</p>
                <ComparisonCell {...row.pusd} highlight />
                <ComparisonCell {...row.usdc} />
                <ComparisonCell {...row.usdt} />
              </div>
            ))}
          </div>
        </div>
        <p className="mt-4 text-center font-mono text-[10px] text-[var(--foreground-dim)]">
          Sources: each issuer's published smart contract, reserve attestation, and Shariah opinion (or absence thereof).
        </p>
      </div>
    </section>
  );
}

function ComparisonCell({
  v,
  tone,
  highlight,
}: {
  v: string | boolean;
  tone: "ok" | "no" | "neutral";
  highlight?: boolean;
}) {
  const cn =
    tone === "ok"
      ? "text-[var(--primary)]"
      : tone === "no"
      ? "text-[var(--danger)]"
      : "text-[var(--foreground-dim)]";
  if (typeof v === "boolean") {
    return (
      <p className={"text-center font-mono text-base " + cn}>
        {v ? "✓" : "✗"}
      </p>
    );
  }
  return (
    <p
      className={
        "text-center text-[11px] leading-snug " +
        cn +
        (highlight ? " font-medium" : "")
      }
    >
      {v}
    </p>
  );
}

function PrinciplesSection() {
  const principles = [
    {
      icon: Lock,
      title: "Non-freezable by construction.",
      desc: "Zakat is a religious right of the recipient. PUSD's contract has no freeze, no blacklist, no pause — what you give is what they receive.",
    },
    {
      icon: ShieldCheck,
      title: "Shariah-compliant end-to-end.",
      desc: "PUSD reserves are held in Commodity Murabaha, Sukuk, and Wakala — never interest-bearing instruments. Reviewed by AAOIFI-aligned scholars.",
    },
    {
      icon: FileSignature,
      title: "Cryptographic receipts.",
      desc: "Every distribution mints an immutable Receipt PDA on Solana. Provable for the giver, auditable for the recipient, permanent for the record.",
    },
    {
      icon: Globe2,
      title: "Built for the global Ummah.",
      desc: "Eleven countries served on day one. Recipients vetted, beneficiaries reached, every dollar traceable from your wallet to a clinic in Yemen.",
    },
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <SectionHeader
        marker="Four principles"
        title={
          <>
            A protocol shaped by <span className="italic">fiqh</span>,
            <br />
            secured by Solana.
          </>
        }
        description="Zakat predates blockchain by 1,400 years. We didn't reinvent it — we just made it programmable, transparent and impossible to interrupt."
      />
      <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2">
        {principles.map((p, i) => (
          <div key={p.title} className="flex flex-col gap-4 bg-[var(--background-elev)] p-8">
            <div className="flex items-center gap-3">
              <span className="text-xs font-medium tracking-[0.18em] text-[var(--gold)]">§ 0{i + 1}</span>
              <div className="rounded-md border border-[var(--border-strong)] bg-[var(--background-elev-2)] p-1.5">
                <p.icon className="h-3.5 w-3.5 text-[var(--primary)]" />
              </div>
            </div>
            <h3 className="font-serif text-2xl leading-tight tracking-tight text-[var(--foreground)]">
              {p.title}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--foreground-muted)]">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      n: "01",
      kicker: "Calculate",
      title: "Connect your wallet. We compute your Zakat.",
      desc: "Hisba scans your PUSD balance, checks if it crosses the nisab threshold (~$582), and applies the 2.5% Zakat rate after verifying a full lunar year of holding.",
      accent: "primary" as const,
    },
    {
      n: "02",
      kicker: "Distribute",
      title: "Choose recipients across the eight asnaf.",
      desc: "Pick from a curated marketplace of vetted organizations and individual beneficiaries — Gaza clinics, Sudanese families, Yemeni mobile health units. Allocate freely.",
      accent: "gold" as const,
    },
    {
      n: "03",
      kicker: "Prove",
      title: "Sign once. Receive an immutable receipt.",
      desc: "A single transaction settles in under a second. A Solana PDA is minted as your receipt — permanent, exportable, audit-ready for tax authorities and your own records.",
      accent: "primary" as const,
    },
  ];
  return (
    <section className="border-t border-[var(--border)] bg-[var(--background-elev)]/30">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <SectionHeader
          marker="How it works"
          title={
            <>
              From obligation to <span className="italic">ujrah</span>,
              <br /> in three signatures.
            </>
          }
          description="Hisba is intentionally minimal. There is no AUM to grow, no yield to extract, no take rate. We exist only to make a 1,400-year-old religious obligation easier to fulfill correctly."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {steps.map((s) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="surface flex flex-col gap-5 p-7"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--foreground-dim)]">
                  Move {s.n} / 03
                </span>
                <span
                  className={
                    "text-[10px] uppercase tracking-[0.18em] " +
                    (s.accent === "gold" ? "text-[var(--gold)]" : "text-[var(--primary)]")
                  }
                >
                  · {s.kicker}
                </span>
              </div>
              <h3 className="font-serif text-2xl leading-tight tracking-tight text-[var(--foreground)]">
                {s.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--foreground-muted)]">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ZakatReceiptShowcase() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <span className="label-marker">Receipt PDA</span>
          <h2 className="font-serif text-4xl leading-[1.05] tracking-tight text-balance text-[var(--foreground)] sm:text-5xl">
            Every Zakat payment is <em className="italic">cryptographically witnessed.</em>
          </h2>
          <p className="text-base leading-relaxed text-[var(--foreground-muted)]">
            Each distribution mints a Program-Derived Account on Solana that records the payer, the
            recipient, the amount, the lunar year of obligation, and the Shariah board certification at
            the moment of payment. It cannot be edited, deleted, or forged.
          </p>
          <ul className="flex flex-col gap-3 pt-2">
            {[
              "Audit-ready for tax-deductible jurisdictions (UK, US, Canada).",
              "Verifiable by recipients to confirm receipt without trusting Hisba.",
              "Permanent record for your own books and end-of-year zakat audit.",
            ].map((t) => (
              <li key={t} className="flex items-start gap-2.5 text-sm text-[var(--foreground-muted)]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="surface relative overflow-hidden p-7">
          <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[var(--primary-glow)] blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-[var(--gold-soft)] blur-3xl" />
          <div className="relative">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <LogoMark size={32} />
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--foreground-dim)]">
                    Hisba Zakat Receipt
                  </p>
                  <p className="font-serif text-2xl text-[var(--foreground)]">
                    1,250.00 <span className="text-sm text-[var(--foreground-muted)]">PUSD</span>
                  </p>
                </div>
              </div>
              <Badge variant="gold">
                <ShieldCheck className="h-3 w-3" />
                Verified
              </Badge>
            </div>

            <div className="mt-6 grid gap-3 border-t border-[var(--border)] pt-5 sm:grid-cols-2">
              <ShowcaseField label="Recipient" value="Gaza Emergency Medical Fund" />
              <ShowcaseField label="Date" value="12 Apr 2026" />
              <ShowcaseField label="Tx Signature" value="5Kq3Mv…RsTuV8" mono />
              <ShowcaseField label="Receipt PDA" value="RcptZkt1XU…vJ7t" mono />
              <ShowcaseField label="Zakat Year" value="1447 AH / 2026" />
              <ShowcaseField label="Shariah Cert" value="AAOIFI-4-2026" mono />
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4">
              <p className="font-mono text-[10px] text-[var(--foreground-dim)]">
                Issued by Hisba · Immutable on Solana
              </p>
              <Button variant="outline" size="sm">
                <ArrowUpRight className="h-3.5 w-3.5" /> View on-chain
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ShowcaseField({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <p className="text-[9px] font-medium uppercase tracking-[0.16em] text-[var(--foreground-dim)]">
        {label}
      </p>
      <p className={"mt-1 text-sm text-[var(--foreground)]" + (mono ? " font-mono" : "")}>{value}</p>
    </div>
  );
}

function AsnafGrid() {
  return (
    <section className="border-y border-[var(--border)] bg-[var(--background-elev)]/30">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <SectionHeader
          marker="The eight asnaf"
          title={
            <>
              Eight categories. <span className="italic">One Qur'an.</span>
              <br /> Zero ambiguity.
            </>
          }
          description="Surat at-Tawbah, verse 60 specifies the only valid recipients of Zakat. Hisba's recipient registry is structured around these eight categories — every organization is verified by an AAOIFI-aligned Shariah board against a specific category."
        />

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ASNAF_CATEGORIES.map((c, i) => (
            <div
              key={c.id}
              className="surface group relative flex flex-col gap-3 p-5 transition-colors hover:border-[var(--border-strong)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--foreground-dim)]">
                  § {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-serif text-xl text-[var(--gold)]">{c.arabic}</span>
              </div>
              <div>
                <p className="font-serif text-lg leading-tight text-[var(--foreground)]">{c.title}</p>
                <p className="font-mono text-[11px] text-[var(--foreground-dim)]">{c.label}</p>
              </div>
              <p className="text-xs leading-relaxed text-[var(--foreground-muted)]">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LiveActivity() {
  const [items, setItems] = useState(() => RECENT_ACTIVITY.slice(0, 8));

  useEffect(() => {
    const id = setInterval(() => {
      const r = RECIPIENTS[Math.floor(Math.random() * RECIPIENTS.length)];
      const seedAddrChars = "abcdefghijklmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ123456789";
      const fromAddr = Array.from({ length: 4 }, () => seedAddrChars[Math.floor(Math.random() * seedAddrChars.length)]).join("") + "…" + Array.from({ length: 4 }, () => seedAddrChars[Math.floor(Math.random() * seedAddrChars.length)]).join("");
      const amounts = [12.5, 25, 50, 87.5, 125, 200, 312.5, 500, 750, 1000];
      const next = {
        time: "just now",
        action: "Distribution",
        from: fromAddr,
        to: r.name,
        amount: amounts[Math.floor(Math.random() * amounts.length)],
      };
      setItems((prev) => [next, ...prev].slice(0, 12));
    }, 3500);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <span className="label-marker">Live · Stream</span>
          <h2 className="mt-4 font-serif text-4xl leading-[1.05] tracking-tight text-balance text-[var(--foreground)] sm:text-5xl">
            Watch the global Ummah, <em className="italic">give in real time.</em>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[var(--foreground-muted)]">
            Every distribution is observable on-chain the instant it confirms. There is no quarterly
            report, no opaque charity overhead, no "we'll get back to you" — just a public ledger of
            obligations fulfilled.
          </p>
          <Button variant="outline" className="mt-6" asChild>
            <Link href="/transparency">View public dashboard <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>

        <div className="lg:col-span-7">
          <div className="surface overflow-hidden">
            <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3">
              <div className="flex items-center gap-3">
                <span className="pulse-dot" />
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--foreground-muted)]">
                  Recent activity
                </span>
              </div>
              <span className="font-mono text-[10px] text-[var(--foreground-dim)]">last 5m</span>
            </div>
            <div className="max-h-[420px] overflow-hidden">
              <AnimatePresence initial={false}>
                {items.map((a, i) => (
                  <motion.div
                    key={`${a.from}-${a.to}-${a.amount}-${i}`}
                    layout
                    initial={{ opacity: 0, y: -16, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, y: 16 }}
                    transition={{ duration: 0.35 }}
                    className="flex items-center justify-between gap-4 border-b border-[var(--border)] px-5 py-3.5 last:border-b-0 hover:bg-[var(--background-elev-2)]/40"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Heart className="h-4 w-4 shrink-0 text-[var(--primary)]" />
                      <div className="min-w-0">
                        <p className="truncate text-sm text-[var(--foreground)]">
                          <span className="font-mono text-xs text-[var(--foreground-dim)]">{a.from}</span>
                          <span className="mx-2 text-[var(--foreground-dim)]">→</span>
                          {a.to}
                        </p>
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--foreground-dim)]">
                          {a.action} · {a.time}
                        </p>
                      </div>
                    </div>
                    <p className="shrink-0 font-mono text-sm text-[var(--foreground)]">
                      +{formatPUSD(a.amount)} <span className="text-[10px] text-[var(--foreground-dim)]">PUSD</span>
                    </p>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section className="border-t border-[var(--border)] bg-[var(--background-elev)]/30">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-center font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--foreground-dim)]">
          § Recipient organizations · Vetted partners
        </p>
        <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--border)] sm:grid-cols-4">
          {PARTNERS.map((p) => (
            <div
              key={p}
              className="flex h-20 items-center justify-center bg-[var(--background-elev)] px-4 text-center"
            >
              <span className="font-serif text-base text-[var(--foreground-muted)]">{p}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CallToAction() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="surface relative overflow-hidden p-10 sm:p-16">
        <div className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full bg-[var(--primary-glow)] blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-[var(--gold-soft)] blur-3xl" />
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-30" />

        <div className="relative flex flex-col items-start gap-6">
          <Badge variant="gold">
            <Zap className="h-3 w-3" />
            Ramadan 1448 in 162 days
          </Badge>
          <h2 className="font-serif text-4xl leading-[1.05] tracking-tight text-balance text-[var(--foreground)] sm:text-5xl md:text-6xl max-w-4xl">
            Your Zakat doesn't need a <em className="italic">middleman.</em>
            <br />
            It needs a <span className="gradient-text-gold">witness.</span>
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-[var(--foreground-muted)]">
            Built in the spirit of the Sunnah: direct, transparent, dignified. No opaque charity overhead.
            No frozen banking rails. Just you, your obligation, and a faqir who needs it tonight.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button size="xl" asChild>
              <Link href="/calculate">
                Calculate my Zakat <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="xl" variant="outline" asChild>
              <Link href="/about">
                <Users className="h-4 w-4" /> Read the whitepaper
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
