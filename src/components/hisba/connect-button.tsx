"use client";

import { useWallet } from "@solana/wallet-adapter-react";
import { useWalletModal } from "@solana/wallet-adapter-react-ui";
import { useHisba } from "@/components/providers/wallet-provider";
import { Button } from "@/components/ui/button";
import { Wallet, ChevronDown, LogOut, Sparkles } from "lucide-react";
import { shortAddr } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { useState } from "react";

export function ConnectButton({ size = "default" }: { size?: "default" | "sm" | "lg" }) {
  const { setVisible } = useWalletModal();
  const { publicKey, disconnect } = useWallet();
  const { walletAddress, isDemo, enableDemoWallet } = useHisba();
  const [open, setOpen] = useState(false);

  if (walletAddress) {
    return (
      <div className="flex items-center gap-2">
        {isDemo && (
          <span className="hidden md:inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--gold)]">
            <Sparkles className="h-3 w-3" />
            Demo
          </span>
        )}
        <Button variant="muted" size={size} className="gap-2" onClick={() => disconnect()}>
          <span className="h-2 w-2 rounded-full bg-[var(--primary)]" />
          <span className="font-mono text-xs">{shortAddr(walletAddress, 4)}</span>
          {publicKey && <LogOut className="h-3.5 w-3.5 opacity-60" />}
        </Button>
      </div>
    );
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size={size} className="gap-2">
          <Wallet className="h-4 w-4" />
          Connect Wallet
          <ChevronDown className="h-3.5 w-3.5 opacity-70" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Connect to Hisba</DialogTitle>
          <DialogDescription>
            Connect a Solana wallet to calculate and distribute your Zakat. We never custody your funds —
            your wallet signs every transaction.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-2 pt-2">
          <Button
            variant="default"
            size="lg"
            onClick={() => {
              setOpen(false);
              setTimeout(() => setVisible(true), 80);
            }}
          >
            <Wallet className="h-4 w-4" />
            Connect Phantom / Backpack / Solflare
          </Button>
          <div className="flex items-center gap-3 py-1.5">
            <div className="h-px flex-1 bg-[var(--border)]" />
            <span className="text-[10px] uppercase tracking-[0.18em] text-[var(--foreground-dim)]">
              or try the demo
            </span>
            <div className="h-px flex-1 bg-[var(--border)]" />
          </div>
          <Button
            variant="outline"
            size="lg"
            onClick={() => {
              enableDemoWallet();
              setOpen(false);
            }}
          >
            <Sparkles className="h-4 w-4 text-[var(--gold)]" />
            Continue with demo wallet
          </Button>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="ghost" size="sm">Cancel</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
