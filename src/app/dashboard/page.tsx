"use client";

import Link from "next/link";
import { useMemo } from "react";
import { motion } from "framer-motion";
import { Wallet, Coins, Heart, FileSignature, ArrowRight, Sparkles, History, RotateCcw } from "lucide-react";
import { useHisba } from "@/components/providers/wallet-provider";
import { ConnectButton } from "@/components/hisba/connect-button";
import { ReceiptCard } from "@/components/hisba/receipt-card";
import { StatCard } from "@/components/hisba/stat-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatPUSD, shortAddr, timeAgo } from "@/lib/utils";
import { ZAKAT } from "@/lib/constants";

export default function DashboardPage() {
  const { walletAddress, hisbaWallet, receipts, isDemo, resetDemoWallet } = useHisba();

  const totalGiven = useMemo(() => receipts.reduce((s, r) => s + r.amount, 0), [receipts]);
  const recipientsCount = useMemo(() => new Set(receipts.map((r) => r.recipient)).size, [receipts]);
  const lastDistribution = receipts[0]?.timestamp;
  const suggestedZakat = useMemo(() => {
    if (!hisbaWallet) return 0;
    return Math.round((hisbaWallet.pusdBalance + hisbaWallet.otherZakatable) * ZAKAT.rate);
  }, [hisbaWallet]);

  if (!walletAddress) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
        <div className="surface flex flex-col items-center gap-5 p-12 text-center">
          <div className="rounded-full border border-[var(--border-strong)] bg-[var(--background-elev-2)] p-4">
            <Wallet className="h-6 w-6 text-[var(--primary)]" />
          </div>
          <h1 className="font-serif text-2xl text-[var(--foreground)]">Connect to view your dashboard</h1>
          <p className="max-w-md text-sm text-[var(--foreground-muted)]">
            Your Zakat history, receipt PDAs, and current obligation — all in one place, all on-chain.
          </p>
          <ConnectButton />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <span className="label-marker">Personal · Dashboard</span>
          <h1 className="font-serif text-4xl leading-tight tracking-tight text-[var(--foreground)] sm:text-5xl">
            Your <em className="italic text-[var(--gold)]">Zakat</em> ledger.
          </h1>
          <p className="font-mono text-xs text-[var(--foreground-muted)]">
            Wallet · {shortAddr(walletAddress, 8)}
            {isDemo && (
              <span className="ml-3 inline-flex items-center gap-1 text-[var(--gold)]">
                <Sparkles className="h-3 w-3" />
                Demo mode
              </span>
            )}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {isDemo && (
            <Button variant="outline" size="sm" onClick={resetDemoWallet}>
              <RotateCcw className="h-3.5 w-3.5" /> Reset demo
            </Button>
          )}
          <Button asChild>
            <Link href="/calculate">
              Pay this hawl <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="PUSD Balance"
          value={formatPUSD(hisbaWallet?.pusdBalance ?? 0)}
          sub="Available for distribution"
          icon={<Coins className="h-4 w-4" />}
        />
        <StatCard
          label="Suggested Zakat"
          value={formatPUSD(suggestedZakat)}
          sub="2.5% of zakatable wealth"
          icon={<Sparkles className="h-4 w-4" />}
          accent="gold"
        />
        <StatCard
          label="Lifetime given"
          value={formatPUSD(totalGiven)}
          sub={lastDistribution ? `Last · ${timeAgo(lastDistribution)}` : "No distributions yet"}
          icon={<Heart className="h-4 w-4" />}
          accent="primary"
        />
        <StatCard
          label="Receipts on-chain"
          value={receipts.length}
          sub={`${recipientsCount} unique recipients`}
          icon={<FileSignature className="h-4 w-4" />}
        />
      </div>

      <div className="mt-12">
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
          <div className="flex items-center gap-3">
            <History className="h-4 w-4 text-[var(--foreground-muted)]" />
            <h2 className="font-serif text-2xl text-[var(--foreground)]">Receipt history</h2>
            <Badge variant="muted">{receipts.length}</Badge>
          </div>
          {receipts.length > 0 && (
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--foreground-dim)]">
              All receipts · Permanent · On Solana
            </p>
          )}
        </div>

        {receipts.length === 0 ? (
          <div className="surface mt-8 flex flex-col items-center gap-4 p-12 text-center">
            <div className="rounded-full border border-[var(--border-strong)] bg-[var(--background-elev-2)] p-4">
              <FileSignature className="h-5 w-5 text-[var(--foreground-muted)]" />
            </div>
            <p className="font-serif text-xl text-[var(--foreground)]">No receipts yet</p>
            <p className="max-w-md text-sm text-[var(--foreground-muted)]">
              Your first Zakat distribution will appear here as a permanent, signed receipt — exportable for
              taxes and forever auditable on-chain.
            </p>
            <Button asChild>
              <Link href="/calculate">
                Calculate my Zakat <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {receipts.map((r, i) => (
              <motion.div
                key={r.pda}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.05, 0.3) }}
              >
                <ReceiptCard receipt={r} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
