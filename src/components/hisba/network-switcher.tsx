"use client";

import { useState } from "react";
import { Check, ChevronDown, Globe, FlaskConical, Sparkles, AlertTriangle } from "lucide-react";
import { useHisba } from "@/components/providers/wallet-provider";
import { type Network } from "@/lib/pusd";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";

const NETWORKS: Array<{
  id: Network;
  label: string;
  desc: string;
  Icon: typeof Globe;
  tone: "primary" | "gold";
  warning?: string;
}> = [
  {
    id: "mainnet",
    label: "Solana Mainnet",
    desc: "Real PUSD. Real transactions. Real impact.",
    Icon: Globe,
    tone: "primary",
    warning:
      "On mainnet, transactions move real PUSD. Always preview the transaction details before signing.",
  },
  {
    id: "devnet",
    label: "Solana Devnet",
    desc: "Test network. No real value at risk.",
    Icon: FlaskConical,
    tone: "gold",
  },
  {
    id: "demo",
    label: "Demo Mode",
    desc: "Simulated wallet & transactions. No connection needed.",
    Icon: Sparkles,
    tone: "gold",
  },
];

export function NetworkSwitcher({ compact = false }: { compact?: boolean }) {
  const { network, setNetwork, isDemo, disableDemoWallet } = useHisba();
  const [open, setOpen] = useState(false);
  const cur = NETWORKS.find((n) => n.id === network) ?? NETWORKS[2];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          className="group inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--background-elev)] px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--foreground-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--foreground)]"
          aria-label="Switch network"
        >
          <span
            className={
              "h-1.5 w-1.5 rounded-full " +
              (network === "mainnet" ? "bg-[var(--primary)]" : "bg-[var(--gold)]")
            }
          />
          {compact ? cur.label.replace("Solana ", "") : cur.label}
          <ChevronDown className="h-3 w-3 opacity-60 group-hover:opacity-100" />
        </button>
      </DialogTrigger>

      <DialogContent className="max-w-md">
        <div className="flex flex-col gap-1.5">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--foreground-dim)]">
            Network
          </p>
          <h2 className="font-serif text-2xl text-[var(--foreground)]">Choose your environment</h2>
          <p className="text-sm text-[var(--foreground-muted)]">
            Hisba can run against real Solana mainnet (real PUSD), Solana devnet (test), or in fully
            simulated demo mode.
          </p>
        </div>

        <div className="flex flex-col gap-2 pt-2">
          {NETWORKS.map((n) => (
            <button
              key={n.id}
              onClick={() => {
                if (n.id !== "demo" && isDemo) disableDemoWallet();
                setNetwork(n.id);
                setOpen(false);
              }}
              className={
                "flex items-start gap-3 rounded-lg border p-4 text-left transition-all " +
                (network === n.id
                  ? "border-[var(--primary)] bg-[var(--primary-soft)]"
                  : "border-[var(--border)] bg-[var(--background-elev-2)] hover:border-[var(--border-strong)]")
              }
            >
              <div
                className={
                  "rounded-md border border-[var(--border-strong)] bg-[var(--background-elev)] p-2 " +
                  (n.tone === "primary" ? "text-[var(--primary)]" : "text-[var(--gold)]")
                }
              >
                <n.Icon className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-medium text-[var(--foreground)]">{n.label}</p>
                  {network === n.id && <Check className="h-3.5 w-3.5 text-[var(--primary)]" />}
                </div>
                <p className="text-xs text-[var(--foreground-muted)]">{n.desc}</p>
                {n.warning && network === n.id && (
                  <p className="mt-2 flex items-start gap-1.5 rounded-md border border-[var(--gold)]/30 bg-[var(--gold-soft)] p-2 text-[10px] text-[var(--gold)]">
                    <AlertTriangle className="mt-0.5 h-3 w-3 shrink-0" />
                    {n.warning}
                  </p>
                )}
              </div>
            </button>
          ))}
        </div>

        <p className="mt-2 font-mono text-[10px] text-[var(--foreground-dim)]">
          Network preference is saved locally. Switch anytime.
        </p>
      </DialogContent>
    </Dialog>
  );
}
