"use client";

import { Recipient } from "@/lib/mock-data";
import { ASNAF_CATEGORIES } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Users, MapPin, ArrowUpRight, Check, Plus, Minus } from "lucide-react";
import { cn, formatPUSD, shortAddr } from "@/lib/utils";
import { useState } from "react";
import { InfoTip } from "@/components/ui/tooltip";

type Props = {
  recipient: Recipient;
  selected?: boolean;
  amount?: number;
  onToggle?: (recipient: Recipient) => void;
  onAmountChange?: (recipient: Recipient, amount: number) => void;
  variant?: "browse" | "select";
};

export function RecipientCard({ recipient, selected, amount = 0, onToggle, onAmountChange, variant = "browse" }: Props) {
  const category = ASNAF_CATEGORIES.find((c) => c.id === recipient.category);
  const [hover, setHover] = useState(false);

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={cn(
        "surface group relative flex flex-col gap-4 p-5 transition-all duration-200",
        selected && "border-[var(--primary)] shadow-[0_0_0_1px_var(--primary),0_8px_32px_-12px_rgba(47,179,122,0.4)]",
        !selected && hover && "border-[var(--border-strong)]",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--background-elev-2)] text-2xl leading-none">
            {recipient.flag}
          </div>
          <div className="flex flex-col gap-1 min-w-0">
            <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--foreground-dim)]">
              {category?.label} · {category?.title}
            </p>
            <h3 className="font-serif text-xl leading-tight tracking-tight text-[var(--foreground)]">
              {recipient.name}
            </h3>
            <p className="flex items-center gap-1.5 text-xs text-[var(--foreground-muted)]">
              <MapPin className="h-3 w-3" />
              {recipient.region}, {recipient.country}
            </p>
          </div>
        </div>
        <Badge variant="gold" className="shrink-0">
          <ShieldCheck className="h-2.5 w-2.5" />
          Verified
        </Badge>
      </div>

      <p className="text-sm leading-relaxed text-[var(--foreground-muted)]">{recipient.description}</p>

      <div className="grid grid-cols-3 gap-3 border-t border-[var(--border)] pt-4">
        <div>
          <p className="text-[9px] font-medium uppercase tracking-[0.16em] text-[var(--foreground-dim)]">
            Total received
          </p>
          <p className="mt-1 font-mono text-sm text-[var(--foreground)]">
            {formatPUSD(recipient.totalReceived, { compact: true })}{" "}
            <span className="text-[10px] text-[var(--foreground-dim)]">PUSD</span>
          </p>
        </div>
        <div>
          <p className="text-[9px] font-medium uppercase tracking-[0.16em] text-[var(--foreground-dim)]">
            Beneficiaries
          </p>
          <p className="mt-1 flex items-center gap-1 font-mono text-sm text-[var(--foreground)]">
            <Users className="h-3 w-3 opacity-60" />
            {formatPUSD(recipient.beneficiaries, { compact: true })}
          </p>
        </div>
        <div>
          <p className="text-[9px] font-medium uppercase tracking-[0.16em] text-[var(--foreground-dim)]">
            <InfoTip content="% of received funds reaching beneficiaries vs. operational overhead, audited monthly.">
              <span className="cursor-help underline-offset-4 decoration-dotted">Efficiency</span>
            </InfoTip>
          </p>
          <p className="mt-1 font-mono text-sm text-[var(--primary)]">
            {(recipient.efficiency * 100).toFixed(0)}%
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
        <span className="font-mono text-[10px] text-[var(--foreground-dim)]">
          PDA · {shortAddr(recipient.pdaAddress, 6)}
        </span>

        {variant === "select" ? (
          <div className="flex items-center gap-2">
            {selected ? (
              <>
                <div className="flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--background-elev-2)] px-1 py-0.5">
                  <button
                    type="button"
                    onClick={() => onAmountChange?.(recipient, Math.max(0, amount - 25))}
                    className="rounded p-1 text-[var(--foreground-muted)] hover:text-[var(--foreground)]"
                    aria-label="Decrease"
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <input
                    value={amount.toFixed(0)}
                    onChange={(e) => {
                      const v = Math.max(0, Number(e.target.value.replace(/[^0-9.]/g, "")) || 0);
                      onAmountChange?.(recipient, v);
                    }}
                    className="w-16 bg-transparent text-center font-mono text-sm text-[var(--foreground)] outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => onAmountChange?.(recipient, amount + 25)}
                    className="rounded p-1 text-[var(--foreground-muted)] hover:text-[var(--foreground)]"
                    aria-label="Increase"
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
                <Button variant="ghost" size="sm" onClick={() => onToggle?.(recipient)}>
                  Remove
                </Button>
              </>
            ) : (
              <Button variant="outline" size="sm" onClick={() => onToggle?.(recipient)}>
                <Check className="h-3.5 w-3.5" /> Select
              </Button>
            )}
          </div>
        ) : (
          <button className="inline-flex items-center gap-1 text-xs font-medium text-[var(--foreground-muted)] transition-colors hover:text-[var(--foreground)]">
            View detail <ArrowUpRight className="h-3 w-3" />
          </button>
        )}
      </div>
    </div>
  );
}
