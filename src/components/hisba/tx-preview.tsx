"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  AlertTriangle,
  Loader2,
  ArrowRight,
  ArrowDownToLine,
  Hash,
  ExternalLink,
  Sparkles,
  Wallet,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useHisba } from "@/components/providers/wallet-provider";
import { type DistributionLeg, buildDistributionTransaction, getConnection } from "@/lib/pusd";
import { useWallet, useConnection } from "@solana/wallet-adapter-react";
import { PublicKey } from "@solana/web3.js";
import { formatPUSD, shortAddr } from "@/lib/utils";

type Step = "preview" | "signing" | "confirmed";

export function TxPreviewDialog({
  open,
  onOpenChange,
  legs,
  onConfirmDemo,
  onConfirmReal,
  selfTest,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  legs: DistributionLeg[];
  onConfirmDemo: () => void;
  onConfirmReal: (signature: string) => void;
  selfTest: boolean;
}) {
  const { network, walletAddress } = useHisba();
  const { publicKey, signTransaction } = useWallet();
  const { connection } = useConnection();
  const [step, setStep] = useState<Step>("preview");
  const [error, setError] = useState<string | null>(null);
  const [estimatedFee, setEstimatedFee] = useState<number | null>(null);
  const [needsAtaFor, setNeedsAtaFor] = useState<number>(0);
  const [signature, setSignature] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setStep("preview");
    setError(null);
    setSignature(null);
    setEstimatedFee(null);
    setNeedsAtaFor(0);

    if (network === "demo" || !publicKey) return;

    let cancelled = false;
    (async () => {
      try {
        const conn = getConnection(network);
        const built = await buildDistributionTransaction(conn, publicKey, legs);
        if (cancelled) return;
        setEstimatedFee(built.estimatedFeeSOL);
        setNeedsAtaFor(built.legs.filter((l) => l.needsAtaCreation).length);
      } catch (e) {
        if (!cancelled) setError(String(e));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [open, network, publicKey, legs, connection]);

  const total = legs.reduce((s, l) => s + l.amount, 0);
  const isReal = network !== "demo";

  async function handleSignReal() {
    if (!publicKey || !signTransaction) {
      setError("Wallet does not support signing");
      return;
    }
    setStep("signing");
    setError(null);
    try {
      const conn = getConnection(network);
      const built = await buildDistributionTransaction(conn, publicKey, legs);
      const signed = await signTransaction(built.transaction);
      const sig = await conn.sendRawTransaction(signed.serialize(), {
        skipPreflight: false,
      });
      await conn.confirmTransaction(sig, "confirmed");
      setSignature(sig);
      setStep("confirmed");
      onConfirmReal(sig);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      setError(msg);
      setStep("preview");
    }
  }

  function handleConfirmDemo() {
    setStep("signing");
    setTimeout(() => {
      onConfirmDemo();
      onOpenChange(false);
    }, 200);
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && step !== "signing" && onOpenChange(false)}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--foreground-dim)]">
              Transaction preview
            </p>
            {network === "mainnet" ? (
              <Badge variant="default">Mainnet · Real PUSD</Badge>
            ) : network === "devnet" ? (
              <Badge variant="gold">Devnet · Test PUSD</Badge>
            ) : (
              <Badge variant="gold">
                <Sparkles className="h-3 w-3" />
                Demo · Simulated
              </Badge>
            )}
          </div>
          <DialogTitle className="font-serif text-2xl">
            {step === "confirmed" ? "Distribution confirmed" : "Review your distribution"}
          </DialogTitle>
        </DialogHeader>

        {step === "confirmed" && signature ? (
          <div className="flex flex-col gap-4">
            <div className="rounded-lg border border-[var(--primary)]/30 bg-[var(--primary-soft)] p-4">
              <p className="flex items-center gap-2 text-sm text-[var(--primary)]">
                <ShieldCheck className="h-4 w-4" />
                Confirmed on Solana {network}
              </p>
              <p className="mt-2 break-all font-mono text-[11px] text-[var(--foreground)]">
                {signature}
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              asChild
            >
              <a
                href={`https://solscan.io/tx/${signature}${network === "devnet" ? "?cluster=devnet" : ""}`}
                target="_blank"
                rel="noreferrer"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                View on Solscan
              </a>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-3">
              <Row label="Total distribution" value={`${formatPUSD(total)} PUSD`} accent />
              <Row label="Recipients" value={`${legs.length}`} />
              <Row
                label="From"
                value={walletAddress ? shortAddr(walletAddress, 6) : "—"}
                mono
              />
              {selfTest && (
                <div className="flex items-start gap-2 rounded-md border border-[var(--gold)]/30 bg-[var(--gold-soft)] p-3 text-[11px] text-[var(--gold)]">
                  <Sparkles className="mt-0.5 h-3 w-3 shrink-0" />
                  <span>
                    <strong className="font-medium">Self-test mode active.</strong> All distribution
                    legs are routed to your own wallet — you'll see a real, on-chain SPL transfer that
                    moves PUSD from yourself to yourself. Useful for verifying the protocol on mainnet
                    without giving anything away.
                  </span>
                </div>
              )}
              {isReal && estimatedFee !== null && (
                <Row
                  label="Estimated network fee"
                  value={`${estimatedFee.toFixed(6)} SOL`}
                  hint="Solana priority + signature fees"
                  mono
                />
              )}
              {isReal && needsAtaFor > 0 && (
                <Row
                  label="Token accounts to create"
                  value={`${needsAtaFor}`}
                  hint="One-time setup for new recipients (~0.002 SOL each)"
                />
              )}
            </div>

            <div className="rounded-lg border border-[var(--border)] bg-[var(--background-elev-2)] p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--foreground-dim)]">
                Instruction breakdown
              </p>
              <div className="mt-3 flex max-h-[180px] flex-col gap-2 overflow-auto">
                {legs.map((l, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-3 border-b border-[var(--border)] pb-2 last:border-b-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs text-[var(--foreground)]">{l.recipientName}</p>
                      <p className="font-mono text-[10px] text-[var(--foreground-dim)]">
                        → {shortAddr(l.recipientAddress, 6)}
                      </p>
                    </div>
                    <p className="shrink-0 font-mono text-xs text-[var(--foreground)]">
                      {formatPUSD(l.amount)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-2 rounded-md border border-[var(--danger)]/40 bg-[var(--danger)]/10 p-3 text-[11px] text-[var(--danger)]">
                <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0" />
                <span className="break-all">{error}</span>
              </div>
            )}

            <div className="flex flex-col gap-2 pt-1 sm:flex-row sm:justify-end">
              <Button
                variant="ghost"
                onClick={() => onOpenChange(false)}
                disabled={step === "signing"}
              >
                Cancel
              </Button>
              {network === "demo" ? (
                <Button onClick={handleConfirmDemo} disabled={step === "signing"}>
                  {step === "signing" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Confirming…
                    </>
                  ) : (
                    <>
                      Sign & confirm <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </Button>
              ) : (
                <Button onClick={handleSignReal} disabled={step === "signing"}>
                  {step === "signing" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Awaiting signature…
                    </>
                  ) : (
                    <>
                      <Wallet className="h-4 w-4" />
                      Sign with wallet
                    </>
                  )}
                </Button>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

function Row({
  label,
  value,
  hint,
  accent,
  mono,
}: {
  label: string;
  value: string;
  hint?: string;
  accent?: boolean;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="min-w-0">
        <p className="text-[11px] text-[var(--foreground-muted)]">{label}</p>
        {hint && <p className="text-[10px] text-[var(--foreground-dim)]">{hint}</p>}
      </div>
      <p
        className={
          "shrink-0 text-sm tabular-nums " +
          (mono ? "font-mono " : "") +
          (accent ? "text-[var(--gold)] text-base" : "text-[var(--foreground)]")
        }
      >
        {value}
      </p>
    </div>
  );
}
