"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  Globe2,
  Users,
  Coins,
  Zap,
  Building2,
  Heart,
  ShieldCheck,
} from "lucide-react";
import { StatCard } from "@/components/hisba/stat-card";
import { SectionHeader } from "@/components/hisba/section-header";
import { WorldMap } from "@/components/hisba/world-map";
import { CountUp } from "@/components/hisba/count-up";
import { Badge } from "@/components/ui/badge";
import { ASNAF_CATEGORIES, HISBA } from "@/lib/constants";
import { PROTOCOL_STATS, RECIPIENTS, RECENT_ACTIVITY } from "@/lib/mock-data";
import { formatPUSD, shortAddr, timeAgo } from "@/lib/utils";

export default function TransparencyPage() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 3000);
    return () => clearInterval(id);
  }, []);

  const livePulseTotal = useMemo(
    () => PROTOCOL_STATS.totalDistributed + tick * 47.5,
    [tick],
  );

  const byCategory = useMemo(() => {
    const map = new Map<string, number>();
    RECIPIENTS.forEach((r) => {
      map.set(r.category, (map.get(r.category) ?? 0) + r.totalReceived);
    });
    return Array.from(map.entries())
      .map(([cat, total]) => ({
        cat,
        total,
        info: ASNAF_CATEGORIES.find((c) => c.id === cat)!,
      }))
      .sort((a, b) => b.total - a.total);
  }, []);

  const totalByCategory = byCategory.reduce((s, c) => s + c.total, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col gap-3">
        <span className="label-marker">Public · Transparency</span>
        <h1 className="font-serif text-4xl leading-tight tracking-tight text-balance text-[var(--foreground)] sm:text-5xl">
          Every dollar, <em className="italic">accounted for.</em>
          <br /> Every minute, <em className="italic text-[var(--gold)]">on-chain.</em>
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-[var(--foreground-muted)]">
          Hisba does not custody Zakat funds. Distributions go directly from giver to recipient. This page
          aggregates on-chain data — verifiable independently by anyone with a Solana RPC.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total Distributed"
          value={
            <motion.span key={tick} initial={{ opacity: 0.6 }} animate={{ opacity: 1 }}>
              {formatPUSD(livePulseTotal, { compact: true })}
            </motion.span>
          }
          sub={
            <span className="flex items-center gap-1.5">
              <span className="pulse-dot" /> Live · PUSD
            </span>
          }
          icon={<Coins className="h-4 w-4" />}
          accent="primary"
        />
        <StatCard
          label="Beneficiaries"
          value={<CountUp value={PROTOCOL_STATS.totalBeneficiaries} compact />}
          sub="Across 12 countries"
          icon={<Users className="h-4 w-4" />}
        />
        <StatCard
          label="Recipients"
          value={PROTOCOL_STATS.activeRecipients}
          sub="Verified by Shariah board"
          icon={<Building2 className="h-4 w-4" />}
        />
        <StatCard
          label="Settlement"
          value={`${PROTOCOL_STATS.avgSettlementSeconds}s`}
          sub="Median, 24/7/365"
          icon={<Zap className="h-4 w-4" />}
          accent="gold"
        />
      </div>

      <div className="mt-14">
        <SectionHeader
          marker="Geographic reach"
          title={
            <>
              The Ummah, <em className="italic">visualized.</em>
            </>
          }
          description="Distribution flows from a giver's wallet anywhere on Earth to recipients in twelve countries. No correspondent banks, no SWIFT delays, no political veto."
        />
        <div className="mt-8">
          <WorldMap />
        </div>
      </div>

      <div className="mt-14 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionHeader
            marker="Distribution"
            title={<>By <em className="italic">asnaf</em> category</>}
            description="The Quranic eight categories of valid Zakat recipients. Hisba's recipient registry is structured around these — every organization is verified against a specific category."
          />
          <div className="surface mt-8 flex flex-col gap-5 p-6">
            {byCategory.map((c) => {
              const pct = (c.total / totalByCategory) * 100;
              return (
                <div key={c.cat} className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="font-serif text-sm text-[var(--gold)]">{c.info.arabic}</span>
                      <span className="text-sm text-[var(--foreground)]">{c.info.title}</span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--foreground-dim)]">
                        {c.info.label}
                      </span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-sm text-[var(--foreground)]">
                        {formatPUSD(c.total, { compact: true })}
                      </span>
                      <span className="font-mono text-[10px] text-[var(--foreground-dim)]">
                        {pct.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                  <div className="relative h-1.5 overflow-hidden rounded-full bg-[var(--background-elev-2)]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${pct}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, ease: "easeOut" }}
                      className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--gold)]"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5">
          <SectionHeader
            marker="Live activity"
            title="Real-time stream"
            description="Distributions surface here the instant they confirm on Solana. No reporting cadence, no quarter-end shenanigans."
          />
          <div className="surface mt-8 overflow-hidden">
            <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
              <div className="flex items-center gap-2">
                <Activity className="h-3.5 w-3.5 text-[var(--primary)]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--foreground-muted)]">
                  Stream
                </span>
              </div>
              <Badge variant="live">
                <span className="pulse-dot" />
                Live
              </Badge>
            </div>
            <div className="max-h-[420px] overflow-auto">
              {RECENT_ACTIVITY.map((a, i) => (
                <div key={i} className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-3 last:border-b-0">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Heart className="h-3.5 w-3.5 shrink-0 text-[var(--primary)]" />
                    <div className="min-w-0">
                      <p className="truncate text-xs text-[var(--foreground)]">
                        <span className="font-mono text-[10px] text-[var(--foreground-dim)]">{a.from}</span>
                        <span className="mx-1.5 text-[var(--foreground-dim)]">→</span>
                        {a.to}
                      </p>
                      <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--foreground-dim)]">
                        {a.time}
                      </p>
                    </div>
                  </div>
                  <p className="shrink-0 font-mono text-xs text-[var(--foreground)]">
                    +{formatPUSD(a.amount)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-14">
        <SectionHeader
          marker="Recipient ledger"
          title="Top recipients"
          description="Each recipient operates a Program-Derived Account on Solana. Click through to verify their cumulative receipts independently."
        />
        <div className="surface mt-8 overflow-hidden">
          <div className="hidden grid-cols-[2fr_1fr_1fr_1fr_2fr] items-center gap-4 border-b border-[var(--border)] bg-[var(--background-elev-2)] px-5 py-3 sm:grid">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--foreground-dim)]">
              Recipient
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--foreground-dim)]">
              Region
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--foreground-dim)]">
              Beneficiaries
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--foreground-dim)]">
              Total
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--foreground-dim)]">
              PDA
            </p>
          </div>
          {RECIPIENTS.slice()
            .sort((a, b) => b.totalReceived - a.totalReceived)
            .map((r) => (
              <div
                key={r.id}
                className="grid grid-cols-1 gap-3 border-b border-[var(--border)] px-5 py-4 transition-colors last:border-b-0 hover:bg-[var(--background-elev-2)]/40 sm:grid-cols-[2fr_1fr_1fr_1fr_2fr] sm:items-center sm:gap-4"
              >
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-[var(--gold)]" />
                  <span className="text-sm text-[var(--foreground)]">{r.name}</span>
                </div>
                <p className="font-mono text-xs text-[var(--foreground-muted)]">
                  {r.country}
                </p>
                <p className="font-mono text-xs text-[var(--foreground)]">
                  {formatPUSD(r.beneficiaries, { compact: true })}
                </p>
                <p className="font-mono text-xs text-[var(--foreground)]">
                  {formatPUSD(r.totalReceived)}
                </p>
                <p className="font-mono text-[10px] text-[var(--foreground-dim)]">
                  {shortAddr(r.pdaAddress, 8)}
                </p>
              </div>
            ))}
        </div>
      </div>

      <div className="mt-14 grid gap-4 sm:grid-cols-3">
        <ContractCard
          label="Hisba Program"
          address={HISBA.programId}
          description="Solana program governing Zakat distributions and Receipt PDA minting."
        />
        <ContractCard
          label="Treasury PDA"
          address={HISBA.treasuryPda}
          description="Hisba operational treasury — funded by voluntary tips, never protocol fees."
        />
        <ContractCard
          label="Recipient Registry"
          address={HISBA.registryPda}
          description="On-chain registry of verified recipient organizations and their categories."
        />
      </div>
    </div>
  );
}

function ContractCard({
  label,
  address,
  description,
}: {
  label: string;
  address: string;
  description: string;
}) {
  return (
    <div className="surface flex flex-col gap-3 p-5">
      <div className="flex items-center gap-2">
        <Globe2 className="h-3.5 w-3.5 text-[var(--foreground-dim)]" />
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--foreground-dim)]">
          {label}
        </p>
      </div>
      <p className="break-all font-mono text-xs text-[var(--foreground)]">{address}</p>
      <p className="text-xs leading-relaxed text-[var(--foreground-muted)]">{description}</p>
    </div>
  );
}
