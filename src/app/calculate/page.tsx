"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Calculator,
  Coins,
  Calendar,
  Wallet,
  ArrowRight,
  Info,
  TrendingUp,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Globe,
  FlaskConical,
  Loader2,
} from "lucide-react";
import { useHisba } from "@/components/providers/wallet-provider";
import { ConnectButton } from "@/components/hisba/connect-button";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ZAKAT, nisabUSD } from "@/lib/constants";
import { formatPUSD, shortAddr, timeAgo } from "@/lib/utils";
import { InfoTip } from "@/components/ui/tooltip";

export default function CalculatePage() {
  const {
    walletAddress,
    hisbaWallet,
    isDemo,
    network,
    refreshBalance,
    loadingBalance,
    solBalance,
  } = useHisba();

  const [extraAssets, setExtraAssets] = useState({
    cash: 0,
    gold: 0,
    silver: 0,
    investments: 0,
    debts: 0,
  });

  const totalZakatable = useMemo(() => {
    const wallet = (hisbaWallet?.pusdBalance ?? 0) + (hisbaWallet?.otherZakatable ?? 0);
    const extras =
      Number(extraAssets.cash || 0) +
      Number(extraAssets.gold || 0) * ZAKAT.goldPriceUSD +
      Number(extraAssets.silver || 0) * ZAKAT.silverPriceUSD +
      Number(extraAssets.investments || 0);
    const debts = Number(extraAssets.debts || 0);
    return Math.max(0, wallet + extras - debts);
  }, [hisbaWallet, extraAssets]);

  const nisab = nisabUSD();
  const aboveNisab = totalZakatable >= nisab;
  const zakatDue = aboveNisab ? totalZakatable * ZAKAT.rate : 0;

  const hawlDays = useMemo(() => {
    if (!hisbaWallet?.hawlStartedAt) return 0;
    return Math.floor((Date.now() - new Date(hisbaWallet.hawlStartedAt).getTime()) / 86400000);
  }, [hisbaWallet]);
  const hawlComplete = hawlDays >= ZAKAT.hawlDays;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col gap-3">
        <span className="label-marker">Step 01 · Calculate</span>
        <h1 className="font-serif text-4xl leading-tight tracking-tight text-balance text-[var(--foreground)] sm:text-5xl">
          Calculate your <em className="italic text-[var(--gold)]">Zakat</em> against{" "}
          <span className="font-mono text-[0.85em]">nisab.</span>
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-[var(--foreground-muted)]">
          Hisba reads your wallet's PUSD and other zakatable assets, applies the lunar-year{" "}
          <em className="italic">hawl</em> check, and computes the canonical 2.5% rate. Methodology is
          AAOIFI-aligned and reviewed by our Shariah board.
        </p>
      </div>

      {!walletAddress && (
        <div className="surface mt-12 flex flex-col items-center gap-5 p-12 text-center">
          <div className="rounded-full border border-[var(--border-strong)] bg-[var(--background-elev-2)] p-4">
            <Wallet className="h-6 w-6 text-[var(--primary)]" />
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="font-serif text-2xl text-[var(--foreground)]">Connect your wallet to begin</h2>
            <p className="max-w-md text-sm text-[var(--foreground-muted)]">
              Hisba never custodies your funds. Your wallet signs every transaction. We only need to
              read your PUSD balance to calculate your obligation.
            </p>
          </div>
          <ConnectButton />
          <p className="font-mono text-[10px] text-[var(--foreground-dim)]">
            No wallet? Use the demo wallet to explore the protocol with simulated PUSD.
          </p>
        </div>
      )}

      {walletAddress && !hisbaWallet && (
        <div className="surface mt-12 flex flex-col items-center gap-4 p-12 text-center">
          <Loader2 className="h-8 w-8 animate-spin text-[var(--primary)]" />
          <div className="flex flex-col gap-2">
            <h2 className="font-serif text-xl text-[var(--foreground)]">Syncing your wallet</h2>
            <p className="max-w-md text-sm text-[var(--foreground-muted)]">
              {network === "demo"
                ? "Switching from demo mode to Solana mainnet so we can read your real PUSD balance…"
                : "Fetching your PUSD balance from the chain. This usually takes a second."}
            </p>
          </div>
        </div>
      )}

      {walletAddress && hisbaWallet && (
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="surface flex flex-col gap-6 p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-full border border-[var(--border-strong)] bg-[var(--background-elev-2)] p-2">
                    <Wallet className="h-4 w-4 text-[var(--primary)]" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--foreground-dim)]">
                      Connected wallet
                    </p>
                    <p className="font-mono text-sm text-[var(--foreground)]">
                      {shortAddr(walletAddress, 6)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {network === "mainnet" && (
                    <Badge variant="default">
                      <Globe className="h-3 w-3" /> Mainnet
                    </Badge>
                  )}
                  {network === "devnet" && (
                    <Badge variant="gold">
                      <FlaskConical className="h-3 w-3" /> Devnet
                    </Badge>
                  )}
                  {isDemo && (
                    <Badge variant="gold">
                      <Sparkles className="h-3 w-3" /> Demo mode
                    </Badge>
                  )}
                  {network !== "demo" && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={refreshBalance}
                      disabled={loadingBalance}
                    >
                      <RefreshCw className={"h-3.5 w-3.5 " + (loadingBalance ? "animate-spin" : "")} />
                      Refresh
                    </Button>
                  )}
                </div>
              </div>
              {network !== "demo" && solBalance !== null && (
                <div className="rounded-md border border-[var(--border)] bg-[var(--background-elev-2)] px-3 py-2 text-[11px] text-[var(--foreground-muted)]">
                  <span className="font-mono">SOL balance:</span>{" "}
                  <span className="font-mono text-[var(--foreground)]">{solBalance.toFixed(4)} SOL</span>
                  <span className="ml-2 text-[var(--foreground-dim)]">
                    · used to pay network fees
                  </span>
                </div>
              )}

              <Tabs defaultValue="wallet">
                <TabsList>
                  <TabsTrigger value="wallet">Wallet assets</TabsTrigger>
                  <TabsTrigger value="extra">Other assets</TabsTrigger>
                  <TabsTrigger value="debts">Debts</TabsTrigger>
                </TabsList>

                <TabsContent value="wallet">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <AssetRow
                      label="PUSD balance"
                      symbol="PUSD"
                      value={hisbaWallet.pusdBalance}
                      tooltip="Detected from your connected wallet on Solana devnet."
                      live
                    />
                    <AssetRow
                      label="Other zakatable SPL"
                      symbol="USD-eq"
                      value={hisbaWallet.otherZakatable}
                      tooltip="Other Solana SPL tokens classified as zakatable cash equivalents (USDC, USDT, BONK staking rewards, etc.)."
                    />
                  </div>
                </TabsContent>

                <TabsContent value="extra">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field
                      label="Cash & bank deposits (USD)"
                      value={extraAssets.cash}
                      onChange={(v) => setExtraAssets((p) => ({ ...p, cash: v }))}
                    />
                    <Field
                      label="Gold (grams)"
                      value={extraAssets.gold}
                      onChange={(v) => setExtraAssets((p) => ({ ...p, gold: v }))}
                      hint={`@ $${ZAKAT.goldPriceUSD.toFixed(2)}/g`}
                    />
                    <Field
                      label="Silver (grams)"
                      value={extraAssets.silver}
                      onChange={(v) => setExtraAssets((p) => ({ ...p, silver: v }))}
                      hint={`@ $${ZAKAT.silverPriceUSD.toFixed(2)}/g`}
                    />
                    <Field
                      label="Stocks / investments (USD)"
                      value={extraAssets.investments}
                      onChange={(v) => setExtraAssets((p) => ({ ...p, investments: v }))}
                    />
                  </div>
                </TabsContent>

                <TabsContent value="debts">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Field
                      label="Short-term debts owed (USD)"
                      value={extraAssets.debts}
                      onChange={(v) => setExtraAssets((p) => ({ ...p, debts: v }))}
                      hint="Deductible from total zakatable wealth"
                    />
                  </div>
                </TabsContent>
              </Tabs>

              <div className="mt-2 grid gap-3 border-t border-[var(--border)] pt-4 sm:grid-cols-2">
                <NisabTracker totalZakatable={totalZakatable} nisab={nisab} aboveNisab={aboveNisab} />
                <HawlTracker hawlDays={hawlDays} hawlComplete={hawlComplete} startedAt={hisbaWallet.hawlStartedAt} />
              </div>
            </div>

            <div className="surface mt-6 flex flex-col gap-4 p-6">
              <div className="flex items-center gap-2 text-[var(--foreground-muted)]">
                <Info className="h-4 w-4" />
                <span className="text-xs">Methodology</span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--foreground-muted)]">
                Hisba follows the AAOIFI Shariah Standard No. 35 on Zakat. Nisab is calculated at the lower
                of the gold standard (87.48g × current spot) or silver standard (612.36g × current spot) —
                we apply silver, the more inclusive threshold, to maximize obligation. Zakat is owed on
                wealth held continuously for one lunar year (354 days, the <em>hawl</em>). The rate is the
                canonical 2.5%. Debts owed by you are deductible. Personal-use assets (home, car, clothing,
                tools) are not zakatable.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ZakatSummary
              total={totalZakatable}
              zakatDue={zakatDue}
              aboveNisab={aboveNisab}
              hawlComplete={hawlComplete}
              pusdBalance={hisbaWallet.pusdBalance}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function AssetRow({
  label,
  symbol,
  value,
  tooltip,
  live,
}: {
  label: string;
  symbol: string;
  value: number;
  tooltip?: string;
  live?: boolean;
}) {
  return (
    <div className="surface-2 flex flex-col gap-2 p-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--foreground-dim)]">
          {tooltip ? (
            <InfoTip content={tooltip}>
              <span className="cursor-help underline-offset-4 decoration-dotted">{label}</span>
            </InfoTip>
          ) : (
            label
          )}
        </p>
        {live && (
          <span className="flex items-center gap-1 text-[9px] uppercase tracking-[0.16em] text-[var(--primary)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--primary)]" /> Live
          </span>
        )}
      </div>
      <p className="font-mono text-2xl font-medium tabular-nums text-[var(--foreground)]">
        {formatPUSD(value)}{" "}
        <span className="text-xs font-normal text-[var(--foreground-muted)]">{symbol}</span>
      </p>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  hint,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  hint?: string;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="flex items-center justify-between gap-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--foreground-dim)]">
        <span>{label}</span>
        {hint && <span className="font-normal normal-case tracking-normal">{hint}</span>}
      </span>
      <input
        type="number"
        inputMode="decimal"
        className="input-base"
        value={value || ""}
        placeholder="0.00"
        onChange={(e) => onChange(Number(e.target.value) || 0)}
      />
    </label>
  );
}

function NisabTracker({
  totalZakatable,
  nisab,
  aboveNisab,
}: {
  totalZakatable: number;
  nisab: number;
  aboveNisab: boolean;
}) {
  const pct = Math.min(100, Math.max(0, (totalZakatable / nisab) * 100));
  return (
    <div className="surface-2 flex flex-col gap-3 p-4">
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--foreground-dim)]">
          <InfoTip content="Nisab is the minimum wealth threshold below which Zakat is not owed. Hisba uses the silver standard (612.36g × spot price) — the lower, more inclusive threshold.">
            <span className="cursor-help underline-offset-4 decoration-dotted">Nisab Threshold</span>
          </InfoTip>
        </p>
        <Badge variant={aboveNisab ? "default" : "muted"}>
          {aboveNisab ? "Above" : "Below"}
        </Badge>
      </div>
      <div className="flex items-end justify-between gap-2">
        <p className="font-mono text-xl text-[var(--foreground)]">${formatPUSD(totalZakatable)}</p>
        <p className="font-mono text-xs text-[var(--foreground-muted)]">/ ${formatPUSD(nisab)}</p>
      </div>
      <div className="relative h-1.5 overflow-hidden rounded-full bg-[var(--background)]">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className={
            "absolute inset-y-0 left-0 rounded-full " +
            (aboveNisab ? "bg-[var(--primary)]" : "bg-[var(--gold)]")
          }
        />
      </div>
    </div>
  );
}

function HawlTracker({
  hawlDays,
  hawlComplete,
  startedAt,
}: {
  hawlDays: number;
  hawlComplete: boolean;
  startedAt: string;
}) {
  const pct = Math.min(100, (hawlDays / ZAKAT.hawlDays) * 100);
  return (
    <div className="surface-2 flex flex-col gap-3 p-4">
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--foreground-dim)]">
          <InfoTip content="Hawl is the requirement that wealth be held continuously for one lunar year (354 days) before Zakat is due on it.">
            <span className="cursor-help underline-offset-4 decoration-dotted">Hawl Progress</span>
          </InfoTip>
        </p>
        <Badge variant={hawlComplete ? "default" : "gold"}>
          {hawlComplete ? "Complete" : "In progress"}
        </Badge>
      </div>
      <div className="flex items-end justify-between gap-2">
        <p className="font-mono text-xl text-[var(--foreground)]">{hawlDays}d</p>
        <p className="font-mono text-xs text-[var(--foreground-muted)]">/ {ZAKAT.hawlDays}d</p>
      </div>
      <div className="relative h-1.5 overflow-hidden rounded-full bg-[var(--background)]">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className={
            "absolute inset-y-0 left-0 rounded-full " +
            (hawlComplete ? "bg-[var(--primary)]" : "bg-[var(--gold)]")
          }
        />
      </div>
      <p className="font-mono text-[10px] text-[var(--foreground-dim)]">
        Started {timeAgo(startedAt)}
      </p>
    </div>
  );
}

function ZakatSummary({
  total,
  zakatDue,
  aboveNisab,
  hawlComplete,
  pusdBalance,
}: {
  total: number;
  zakatDue: number;
  aboveNisab: boolean;
  hawlComplete: boolean;
  pusdBalance: number;
}) {
  const canDistribute = aboveNisab && hawlComplete && zakatDue > 0;
  const pusdAvailable = pusdBalance >= zakatDue;

  return (
    <div className="surface sticky top-24 overflow-hidden">
      <div className="border-b border-[var(--border)] bg-[var(--background-elev-2)] px-6 py-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--foreground-dim)]">
          Zakat Summary
        </p>
        <p className="font-serif text-xl text-[var(--foreground)]">Your obligation, this hawl</p>
      </div>

      <div className="flex flex-col gap-5 p-6">
        <div className="flex flex-col gap-2">
          <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--foreground-dim)]">
            Total zakatable wealth
          </p>
          <p className="font-mono text-3xl font-medium tabular-nums text-[var(--foreground)]">
            ${formatPUSD(total)}
          </p>
        </div>

        <div className="h-px bg-[var(--border)]" />

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--foreground-dim)]">
              Zakat due (2.5%)
            </p>
            <Badge variant="gold">
              <Calculator className="h-2.5 w-2.5" />
              Computed
            </Badge>
          </div>
          <p className="font-serif text-5xl tabular-nums text-[var(--gold)]">
            {formatPUSD(zakatDue)}
            <span className="ml-2 text-base font-mono text-[var(--foreground-muted)]">PUSD</span>
          </p>
        </div>

        <div className="grid gap-2">
          <Check
            ok={aboveNisab}
            label={aboveNisab ? "Above nisab — Zakat is owed" : "Below nisab — no Zakat owed"}
          />
          <Check ok={hawlComplete} label={hawlComplete ? "Hawl complete" : "Hawl in progress"} />
          <Check
            ok={pusdAvailable}
            label={
              pusdAvailable
                ? `Sufficient PUSD balance (${formatPUSD(pusdBalance)})`
                : `Insufficient PUSD (${formatPUSD(pusdBalance)} available)`
            }
          />
        </div>

        <Button size="lg" disabled={!canDistribute} asChild>
          <Link href="/distribute">
            {canDistribute ? "Choose recipients" : "Continue when due"} <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>

        <p className="text-center font-mono text-[10px] text-[var(--foreground-dim)]">
          0 bps protocol fee · 100% to recipients
        </p>
      </div>
    </div>
  );
}

function Check({ ok, label }: { ok: boolean; label: string }) {
  const Icon = ok ? CheckCircle2 : AlertCircle;
  return (
    <div className="flex items-center gap-2 text-xs">
      <Icon className={"h-3.5 w-3.5 " + (ok ? "text-[var(--primary)]" : "text-[var(--foreground-dim)]")} />
      <span className={ok ? "text-[var(--foreground)]" : "text-[var(--foreground-muted)]"}>{label}</span>
    </div>
  );
}
