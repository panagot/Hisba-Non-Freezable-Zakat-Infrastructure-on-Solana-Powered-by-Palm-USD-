"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowRight,
  Filter,
  CheckCircle2,
  Loader2,
  Sparkles,
  Wallet,
  X,
  Search,
  ShieldCheck,
  Zap,
  Globe,
  FlaskConical,
} from "lucide-react";
import { useHisba } from "@/components/providers/wallet-provider";
import { ConnectButton } from "@/components/hisba/connect-button";
import { RecipientCard } from "@/components/hisba/recipient-card";
import { ReceiptCard } from "@/components/hisba/receipt-card";
import { TxPreviewDialog } from "@/components/hisba/tx-preview";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ASNAF_CATEGORIES, ZAKAT } from "@/lib/constants";
import { RECIPIENTS, type Recipient } from "@/lib/mock-data";
import { simulateDistribution, type HisbaReceipt } from "@/lib/hisba-program";
import type { DistributionLeg } from "@/lib/pusd";
import { formatPUSD } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { InfoTip } from "@/components/ui/tooltip";

type Selected = Map<string, { recipient: Recipient; amount: number }>;

export default function DistributePage() {
  const { walletAddress, hisbaWallet, addReceipts, decreasePusd, network, isDemo } = useHisba();

  const [selected, setSelected] = useState<Selected>(new Map());
  const [filterCategory, setFilterCategory] = useState<string | "all">("all");
  const [search, setSearch] = useState("");
  const [previewOpen, setPreviewOpen] = useState(false);
  const [selfTest, setSelfTest] = useState(false);
  const [completedReceipts, setCompletedReceipts] = useState<HisbaReceipt[] | null>(null);

  const suggestedZakat = useMemo(() => {
    if (!hisbaWallet) return 0;
    return Math.round((hisbaWallet.pusdBalance + hisbaWallet.otherZakatable) * ZAKAT.rate);
  }, [hisbaWallet]);

  const totalSelected = useMemo(() => {
    let s = 0;
    selected.forEach((v) => (s += v.amount));
    return s;
  }, [selected]);

  const filtered = useMemo(() => {
    return RECIPIENTS.filter((r) => {
      if (filterCategory !== "all" && r.category !== filterCategory) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        if (
          !r.name.toLowerCase().includes(q) &&
          !r.country.toLowerCase().includes(q) &&
          !r.region.toLowerCase().includes(q)
        )
          return false;
      }
      return true;
    });
  }, [filterCategory, search]);

  const distributionLegs: DistributionLeg[] = useMemo(() => {
    const legs: DistributionLeg[] = [];
    selected.forEach(({ recipient, amount }) => {
      legs.push({
        recipientName: recipient.name,
        recipientAddress: selfTest && walletAddress ? walletAddress : recipient.pdaAddress,
        amount,
      });
    });
    return legs;
  }, [selected, selfTest, walletAddress]);

  function toggleRecipient(r: Recipient) {
    setSelected((prev) => {
      const next = new Map(prev);
      if (next.has(r.id)) {
        next.delete(r.id);
      } else {
        const remaining = Math.max(0, suggestedZakat - totalSelected);
        const seed = remaining > 0 ? Math.min(remaining, Math.max(50, Math.round(suggestedZakat / 4))) : 100;
        next.set(r.id, { recipient: r, amount: seed });
      }
      return next;
    });
  }

  function setAmount(r: Recipient, amount: number) {
    setSelected((prev) => {
      const next = new Map(prev);
      const cur = next.get(r.id);
      if (cur) next.set(r.id, { ...cur, amount });
      return next;
    });
  }

  function autoSplit() {
    if (selected.size === 0) {
      const top = RECIPIENTS.slice(0, 3);
      const each = Math.round((suggestedZakat || 300) / 3);
      const map: Selected = new Map();
      top.forEach((r) => map.set(r.id, { recipient: r, amount: each }));
      setSelected(map);
      return;
    }
    const each = Math.round((suggestedZakat || totalSelected || 300) / selected.size);
    setSelected((prev) => {
      const next = new Map(prev);
      next.forEach((v, k) => next.set(k, { ...v, amount: each }));
      return next;
    });
  }

  function handleOpenPreview() {
    if (!walletAddress || selected.size === 0) return;
    if (totalSelected <= 0) {
      toast.error("Allocate an amount to at least one recipient");
      return;
    }
    if (hisbaWallet && totalSelected > hisbaWallet.pusdBalance) {
      toast.error("Total exceeds your PUSD balance");
      return;
    }
    setPreviewOpen(true);
  }

  async function handleConfirmDemo() {
    if (!walletAddress) return;
    const distributions = Array.from(selected.values()).map((s) => ({
      recipientId: s.recipient.id,
      recipientPda: s.recipient.pdaAddress,
      recipientName: s.recipient.name,
      amount: s.amount,
    }));
    const receipts = await simulateDistribution(walletAddress, distributions, { latencyMs: 900 });
    decreasePusd(totalSelected);
    addReceipts(receipts);
    setCompletedReceipts(receipts);
    toast.success("Distribution confirmed", {
      description: `${formatPUSD(totalSelected)} PUSD distributed across ${receipts.length} recipients`,
    });
  }

  function handleConfirmReal(signature: string) {
    if (!walletAddress) return;
    const distributions = Array.from(selected.values()).map((s) => ({
      recipientId: s.recipient.id,
      recipientPda: s.recipient.pdaAddress,
      recipientName: s.recipient.name,
      amount: s.amount,
    }));
    const ts = Date.now();
    const year = new Date().getFullYear();
    const receipts: HisbaReceipt[] = distributions.map((d, i) => ({
      pda: signature.slice(0, 20) + "..." + d.recipientPda.slice(0, 6),
      txSig: signature,
      payer: walletAddress,
      recipient: d.recipientName,
      recipientPda: d.recipientPda,
      amount: d.amount,
      timestamp: new Date(ts + i).toISOString(),
      zakatYear: year,
      shariahCertId: `AAOIFI-${1 + (Math.abs(ts) % 5)}-${year}`,
    }));
    decreasePusd(totalSelected);
    addReceipts(receipts);
    setCompletedReceipts(receipts);
    setPreviewOpen(false);
    toast.success(`Confirmed on ${network === "mainnet" ? "Mainnet" : "Devnet"}`, {
      description: `${formatPUSD(totalSelected)} PUSD · ${receipts.length} recipients`,
    });
  }

  if (!walletAddress) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
        <div className="surface flex flex-col items-center gap-5 p-12 text-center">
          <div className="rounded-full border border-[var(--border-strong)] bg-[var(--background-elev-2)] p-4">
            <Wallet className="h-6 w-6 text-[var(--primary)]" />
          </div>
          <h1 className="font-serif text-2xl text-[var(--foreground)]">Connect to distribute Zakat</h1>
          <p className="max-w-md text-sm text-[var(--foreground-muted)]">
            You need a connected wallet (or the demo wallet) to distribute PUSD. Recipients are public —
            you can browse them below without connecting.
          </p>
          <ConnectButton />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <Link
        href="/calculate"
        className="inline-flex items-center gap-1.5 text-xs text-[var(--foreground-muted)] hover:text-[var(--foreground)]"
      >
        <ArrowLeft className="h-3 w-3" /> Back to calculator
      </Link>

      <div className="mt-4 flex flex-col gap-3">
        <span className="label-marker">Step 02 · Distribute</span>
        <h1 className="font-serif text-4xl leading-tight tracking-tight text-balance text-[var(--foreground)] sm:text-5xl">
          Allocate to recipients across the <em className="italic">eight asnaf.</em>
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-[var(--foreground-muted)]">
          Each recipient is verified by an AAOIFI-aligned Shariah board against a specific Quranic category.
          You can split your Zakat across as many as you wish — Hisba bundles them into a single transaction.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="surface flex flex-wrap items-center gap-3 p-4">
            <div className="flex flex-1 min-w-[260px] items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--background-elev-2)] px-3">
              <Search className="h-4 w-4 text-[var(--foreground-muted)]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, country, region…"
                className="h-10 flex-1 bg-transparent text-sm text-[var(--foreground)] placeholder:text-[var(--foreground-dim)] outline-none"
              />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto -mx-1 px-1">
              <Filter className="h-3.5 w-3.5 shrink-0 text-[var(--foreground-muted)]" />
              <CategoryFilter value={filterCategory} onChange={setFilterCategory} />
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Button variant="ghost" size="sm" onClick={autoSplit}>
              <Sparkles className="h-3.5 w-3.5 text-[var(--gold)]" /> Auto-split
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                const emergency = ["gaza-medical", "sudan-displaced", "yemen-clinics"];
                const each = Math.round((suggestedZakat || 300) / 3);
                const map: Selected = new Map();
                emergency.forEach((id) => {
                  const r = RECIPIENTS.find((x) => x.id === id);
                  if (r) map.set(r.id, { recipient: r, amount: each });
                });
                setSelected(map);
              }}
            >
              🚨 Crisis triage
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                const each = Math.round((suggestedZakat || 800) / 8);
                const oneFromEach: Selected = new Map();
                ASNAF_CATEGORIES.forEach((cat) => {
                  const r = RECIPIENTS.find((x) => x.category === cat.id);
                  if (r) oneFromEach.set(r.id, { recipient: r, amount: each });
                });
                setSelected(oneFromEach);
              }}
            >
              Distribute across all 8 asnaf
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setSelected(new Map())}>
              <X className="h-3.5 w-3.5" /> Clear
            </Button>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {filtered.map((r) => {
              const sel = selected.get(r.id);
              return (
                <RecipientCard
                  key={r.id}
                  recipient={r}
                  selected={!!sel}
                  amount={sel?.amount ?? 0}
                  onToggle={toggleRecipient}
                  onAmountChange={setAmount}
                  variant="select"
                />
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="surface mt-5 flex flex-col items-center gap-3 p-12 text-center">
              <p className="text-sm text-[var(--foreground-muted)]">
                No recipients match your filters.
              </p>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearch("");
                  setFilterCategory("all");
                }}
              >
                Clear filters
              </Button>
            </div>
          )}
        </div>

        <div className="lg:col-span-4">
          <div className="sticky top-24 flex flex-col gap-4">
            <div className="surface flex flex-col gap-5 p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--foreground-dim)]">
                  Distribution cart
                </span>
                <Badge variant="default">{selected.size}</Badge>
              </div>

              {selected.size === 0 ? (
                <div className="flex flex-col gap-3 py-2 text-sm text-[var(--foreground-muted)]">
                  <p>Select recipients from the marketplace to begin allocating your Zakat.</p>
                  <Button variant="outline" size="sm" onClick={autoSplit}>
                    <Sparkles className="h-3.5 w-3.5 text-[var(--gold)]" /> Auto-split across top 3
                  </Button>
                </div>
              ) : (
                <ul className="flex flex-col divide-y divide-[var(--border)]">
                  {Array.from(selected.values()).map((s) => (
                    <li key={s.recipient.id} className="flex items-center justify-between gap-3 py-2.5">
                      <div className="min-w-0 flex items-center gap-2">
                        <span className="text-base">{s.recipient.flag}</span>
                        <div className="min-w-0">
                          <p className="truncate text-sm text-[var(--foreground)]">{s.recipient.short}</p>
                          <p className="text-[10px] uppercase tracking-[0.14em] text-[var(--foreground-dim)]">
                            {ASNAF_CATEGORIES.find((c) => c.id === s.recipient.category)?.label}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm tabular-nums text-[var(--foreground)]">
                          {formatPUSD(s.amount)}
                        </span>
                        <button
                          onClick={() => toggleRecipient(s.recipient)}
                          className="text-[var(--foreground-dim)] hover:text-[var(--foreground)]"
                          aria-label="Remove"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex flex-col gap-3 border-t border-[var(--border)] pt-4">
                <Row label="Suggested Zakat (2.5%)" value={`${formatPUSD(suggestedZakat)} PUSD`} />
                <Row
                  label="Total allocated"
                  value={`${formatPUSD(totalSelected)} PUSD`}
                  emphasis
                />
                <Row
                  label="Protocol fee"
                  value="0.00 PUSD"
                  hint="Always free. Forever."
                />
                <Row
                  label="Wallet balance after"
                  value={`${formatPUSD(Math.max(0, (hisbaWallet?.pusdBalance ?? 0) - totalSelected))} PUSD`}
                  muted
                />
              </div>

              {network !== "demo" && !isDemo && (
                <div className="flex items-start gap-2.5 rounded-lg border border-[var(--border)] bg-[var(--background-elev-2)] p-3">
                  <input
                    id="self-test"
                    type="checkbox"
                    checked={selfTest}
                    onChange={(e) => setSelfTest(e.target.checked)}
                    className="mt-0.5 h-3.5 w-3.5 accent-[var(--primary)]"
                  />
                  <label htmlFor="self-test" className="flex-1 cursor-pointer">
                    <p className="text-xs font-medium text-[var(--foreground)]">
                      <InfoTip content="Routes all distributions to your own wallet — a real, signable, on-chain transaction that doesn't move PUSD elsewhere. Use this to verify the protocol on mainnet without sending real value to recipients.">
                        <span className="cursor-help underline-offset-4 decoration-dotted">
                          Self-test mode
                        </span>
                      </InfoTip>
                    </p>
                    <p className="text-[10px] leading-relaxed text-[var(--foreground-muted)]">
                      Send to your own wallet to test the real-PUSD flow safely.
                    </p>
                  </label>
                </div>
              )}

              <Button
                size="lg"
                disabled={selected.size === 0 || totalSelected <= 0}
                onClick={handleOpenPreview}
              >
                {network === "mainnet" ? (
                  <>
                    <Globe className="h-4 w-4" />
                    Review &amp; sign · Mainnet
                  </>
                ) : network === "devnet" ? (
                  <>
                    <FlaskConical className="h-4 w-4" />
                    Review &amp; sign · Devnet
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Review &amp; sign · Demo
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </Button>

              <p className="text-center font-mono text-[10px] text-[var(--foreground-dim)]">
                {network === "mainnet"
                  ? "Real PUSD · Real transaction · Real impact"
                  : network === "devnet"
                  ? "Test PUSD · No value at stake"
                  : "Simulated · No wallet signature required"}
              </p>
            </div>

            <div className="surface flex items-start gap-3 p-4">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gold)]" />
              <p className="text-xs leading-relaxed text-[var(--foreground-muted)]">
                Recipients are reviewed quarterly by Hisba's Shariah board. You may verify any recipient's
                ledger directly on Solana — every dollar received and disbursed is on-chain.
              </p>
            </div>
          </div>
        </div>
      </div>

      <TxPreviewDialog
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        legs={distributionLegs}
        onConfirmDemo={async () => {
          await handleConfirmDemo();
          setPreviewOpen(false);
        }}
        onConfirmReal={handleConfirmReal}
        selfTest={selfTest}
      />

      <CompletionDialog
        receipts={completedReceipts}
        onClose={() => {
          setCompletedReceipts(null);
          setSelected(new Map());
        }}
      />
    </div>
  );
}

function Row({
  label,
  value,
  emphasis,
  muted,
  hint,
}: {
  label: string;
  value: string;
  emphasis?: boolean;
  muted?: boolean;
  hint?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div>
        <p className="text-[11px] text-[var(--foreground-muted)]">{label}</p>
        {hint && <p className="text-[10px] text-[var(--foreground-dim)]">{hint}</p>}
      </div>
      <p
        className={
          "font-mono text-sm tabular-nums " +
          (emphasis ? "text-[var(--gold)] text-base" : muted ? "text-[var(--foreground-muted)]" : "text-[var(--foreground)]")
        }
      >
        {value}
      </p>
    </div>
  );
}

function CategoryFilter({
  value,
  onChange,
}: {
  value: string | "all";
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <FilterChip active={value === "all"} onClick={() => onChange("all")}>
        All
      </FilterChip>
      {ASNAF_CATEGORIES.map((c) => (
        <FilterChip key={c.id} active={value === c.id} onClick={() => onChange(c.id)}>
          {c.label}
        </FilterChip>
      ))}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={
        "shrink-0 whitespace-nowrap rounded-full border px-3 py-1.5 text-[11px] font-medium transition-all " +
        (active
          ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]"
          : "border-[var(--border)] text-[var(--foreground-muted)] hover:border-[var(--border-strong)] hover:text-[var(--foreground)]")
      }
    >
      {children}
    </button>
  );
}

function CompletionDialog({
  receipts,
  onClose,
}: {
  receipts: HisbaReceipt[] | null;
  onClose: () => void;
}) {
  const total = receipts?.reduce((s, r) => s + r.amount, 0) ?? 0;

  return (
    <Dialog open={!!receipts} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <div className="mb-2 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[var(--primary)]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--primary)]">
              Distribution confirmed
            </span>
          </div>
          <DialogTitle className="font-serif text-3xl">
            Your Zakat has been received.
          </DialogTitle>
          <DialogDescription>
            <span className="font-mono text-[var(--foreground)]">{formatPUSD(total)} PUSD</span> distributed
            across {receipts?.length ?? 0} recipients in a single Solana transaction. Receipts are now
            permanent.
          </DialogDescription>
        </DialogHeader>

        <AnimatePresence>
          <div className="flex max-h-[400px] flex-col gap-3 overflow-auto py-2">
            {receipts?.map((r, i) => (
              <motion.div
                key={r.pda}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <ReceiptCard receipt={r} />
              </motion.div>
            ))}
          </div>
        </AnimatePresence>

        <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
          <Button variant="ghost" onClick={onClose}>
            Close
          </Button>
          <Button asChild>
            <Link href="/dashboard">View dashboard</Link>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
