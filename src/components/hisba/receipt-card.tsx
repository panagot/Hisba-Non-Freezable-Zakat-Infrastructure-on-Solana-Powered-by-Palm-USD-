"use client";

import { useState } from "react";
import { toast } from "sonner";
import { HisbaReceipt } from "@/lib/hisba-program";
import { LogoMark } from "@/components/hisba/logo";
import {
  ShieldCheck,
  Hash,
  Calendar,
  ArrowDownToLine,
  FileSignature,
  Copy,
  Check,
  Share2,
  ExternalLink,
} from "lucide-react";
import { formatPUSD, shortAddr, formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useHisba } from "@/components/providers/wallet-provider";

export function ReceiptCard({ receipt }: { receipt: HisbaReceipt }) {
  const { network } = useHisba();
  const [copied, setCopied] = useState(false);

  const txExplorerUrl =
    network === "demo"
      ? null
      : `https://solscan.io/tx/${receipt.txSig}${network === "devnet" ? "?cluster=devnet" : ""}`;

  function handleCopy() {
    navigator.clipboard.writeText(receipt.txSig).then(() => {
      setCopied(true);
      toast.success("Transaction signature copied");
      setTimeout(() => setCopied(false), 1500);
    });
  }

  function handleShare() {
    const text = `I just paid ${formatPUSD(receipt.amount)} PUSD in Zakat to ${receipt.recipient} via Hisba — non-freezable, Shariah-compliant Zakat infrastructure on Solana.`;
    if (navigator.share) {
      navigator.share({ title: "Hisba Zakat Receipt", text }).catch(() => {});
    } else {
      navigator.clipboard.writeText(text).then(() => {
        toast.success("Receipt summary copied");
      });
    }
  }

  return (
    <div className="surface relative overflow-hidden p-6">
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[var(--primary-glow)] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-[var(--gold-soft)] blur-3xl" />

      <div className="relative flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <LogoMark size={28} />
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--foreground-dim)]">
              Hisba Zakat Receipt
            </p>
            <p className="font-serif text-xl text-[var(--foreground)]">
              {formatPUSD(receipt.amount)} <span className="text-sm text-[var(--foreground-muted)]">PUSD</span>
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--gold)]/30 bg-[var(--gold-soft)] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--gold)]">
          <ShieldCheck className="h-3 w-3" />
          Shariah Verified
        </span>
      </div>

      <div className="relative mt-6 grid gap-3 border-t border-[var(--border)] pt-5 sm:grid-cols-2">
        <Field label="Recipient" value={receipt.recipient} />
        <Field label="Date" value={formatDate(receipt.timestamp)} icon={<Calendar className="h-3 w-3" />} />
        <Field
          label="Tx Signature"
          value={shortAddr(receipt.txSig, 6)}
          icon={<Hash className="h-3 w-3" />}
          mono
        />
        <Field
          label="Receipt PDA"
          value={shortAddr(receipt.pda, 6)}
          icon={<FileSignature className="h-3 w-3" />}
          mono
        />
        <Field label="Zakat Year" value={receipt.zakatYear} />
        <Field label="Shariah Cert" value={receipt.shariahCertId} mono />
      </div>

      <div className="relative mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
        <p className="font-mono text-[10px] text-[var(--foreground-dim)]">
          Issued by Hisba · Immutable on Solana
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="ghost" size="sm" onClick={handleCopy}>
            {copied ? <Check className="h-3.5 w-3.5 text-[var(--primary)]" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy sig"}
          </Button>
          <Button variant="ghost" size="sm" onClick={handleShare}>
            <Share2 className="h-3.5 w-3.5" /> Share
          </Button>
          {txExplorerUrl ? (
            <Button variant="outline" size="sm" asChild>
              <a href={txExplorerUrl} target="_blank" rel="noreferrer">
                <ExternalLink className="h-3.5 w-3.5" /> Solscan
              </a>
            </Button>
          ) : (
            <Button variant="outline" size="sm">
              <ArrowDownToLine className="h-3.5 w-3.5" /> Download PDF
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  icon,
  mono,
}: {
  label: string;
  value: React.ReactNode;
  icon?: React.ReactNode;
  mono?: boolean;
}) {
  return (
    <div>
      <p className="text-[9px] font-medium uppercase tracking-[0.16em] text-[var(--foreground-dim)]">
        {label}
      </p>
      <p
        className={
          "mt-1 flex items-center gap-1.5 text-sm text-[var(--foreground)]" +
          (mono ? " font-mono" : "")
        }
      >
        {icon && <span className="text-[var(--foreground-dim)]">{icon}</span>}
        {value}
      </p>
    </div>
  );
}
