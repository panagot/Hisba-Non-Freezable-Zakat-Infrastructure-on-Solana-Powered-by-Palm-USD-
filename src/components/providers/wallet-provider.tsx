"use client";

import {
  ReactNode,
  useMemo,
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
} from "react";
import {
  ConnectionProvider,
  WalletProvider as SolanaWalletProvider,
  useWallet,
  useConnection,
} from "@solana/wallet-adapter-react";
import { WalletModalProvider } from "@solana/wallet-adapter-react-ui";
import { PublicKey } from "@solana/web3.js";
import {
  deriveDemoWallet,
  type HisbaWallet,
  type HisbaReceipt,
} from "@/lib/hisba-program";
import {
  getRpcEndpoint,
  fetchPusdBalance,
  fetchSolBalance,
  type Network,
} from "@/lib/pusd";

import "@solana/wallet-adapter-react-ui/styles.css";

type HisbaContextValue = {
  walletAddress: string | null;
  isDemo: boolean;
  network: Network;
  setNetwork: (n: Network) => void;
  hisbaWallet: HisbaWallet | null;
  receipts: HisbaReceipt[];
  addReceipts: (rs: HisbaReceipt[]) => void;
  enableDemoWallet: () => void;
  disableDemoWallet: () => void;
  resetDemoWallet: () => void;
  decreasePusd: (n: number) => void;
  refreshBalance: () => Promise<void>;
  loadingBalance: boolean;
  solBalance: number | null;
};

const HisbaContext = createContext<HisbaContextValue | null>(null);

const DEMO_ADDRESS = "8DemoHisbaUserHaJjFundFamilyZakat2026XyZqRsT";

function HisbaInner({
  children,
  network,
  setNetwork,
}: {
  children: ReactNode;
  network: Network;
  setNetwork: (n: Network) => void;
}) {
  const { publicKey } = useWallet();
  const { connection } = useConnection();
  const [demoEnabled, setDemoEnabled] = useState<boolean>(false);
  const [hisbaWallet, setHisbaWallet] = useState<HisbaWallet | null>(null);
  const [receipts, setReceipts] = useState<HisbaReceipt[]>([]);
  const [loadingBalance, setLoadingBalance] = useState(false);
  const [solBalance, setSolBalance] = useState<number | null>(null);

  const realAddr = publicKey?.toBase58() ?? null;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const v = window.localStorage.getItem("hisba.demoEnabled");
    if (v === "1") setDemoEnabled(true);
    const stored = window.localStorage.getItem("hisba.receipts");
    if (stored) {
      try {
        setReceipts(JSON.parse(stored));
      } catch {}
    }
  }, []);

  const refreshBalance = useCallback(async () => {
    if (!publicKey || network === "demo") return;
    setLoadingBalance(true);
    try {
      const [pusd, sol] = await Promise.all([
        fetchPusdBalance(connection, publicKey),
        fetchSolBalance(connection, publicKey),
      ]);
      setSolBalance(sol);
      const addr = publicKey.toBase58();
      const hawlFromStorage =
        typeof window !== "undefined"
          ? window.localStorage.getItem(`hisba.hawlStarted.${addr}`)
          : null;
      const w: HisbaWallet = {
        address: addr,
        pusdBalance: pusd,
        otherZakatable: 0,
        hawlStartedAt:
          hawlFromStorage ??
          hisbaWallet?.hawlStartedAt ??
          (() => {
            const d = new Date(Date.now() - 380 * 86400 * 1000).toISOString();
            if (typeof window !== "undefined") {
              window.localStorage.setItem(`hisba.hawlStarted.${addr}`, d);
            }
            return d;
          })(),
      };
      setHisbaWallet(w);
    } catch (e) {
      console.warn("Balance fetch failed", e);
      const addr = publicKey.toBase58();
      setHisbaWallet({
        address: addr,
        pusdBalance: 0,
        otherZakatable: 0,
        hawlStartedAt: new Date(Date.now() - 380 * 86400 * 1000).toISOString(),
      });
      setSolBalance(0);
    } finally {
      setLoadingBalance(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [publicKey, connection, network]);

  useEffect(() => {
    if (realAddr && network !== "demo") {
      refreshBalance();
      return;
    }
    if (realAddr && network === "demo") {
      /* Wallet just connected while UI was on Demo — auto-switch runs next; don't clear. */
      return;
    }
    if (!realAddr && demoEnabled) {
      if (typeof window === "undefined") return;
      const key = `hisba.wallet.${DEMO_ADDRESS}`;
      const cached = window.localStorage.getItem(key);
      if (cached) {
        try {
          setHisbaWallet(JSON.parse(cached));
          return;
        } catch {}
      }
      const w = deriveDemoWallet(DEMO_ADDRESS);
      window.localStorage.setItem(key, JSON.stringify(w));
      setHisbaWallet(w);
      setSolBalance(null);
      return;
    }
    setHisbaWallet(null);
    setSolBalance(null);
  }, [realAddr, demoEnabled, network, refreshBalance]);

  const enableDemoWallet = useCallback(() => {
    setDemoEnabled(true);
    setNetwork("demo");
    if (typeof window !== "undefined") {
      window.localStorage.setItem("hisba.demoEnabled", "1");
    }
  }, [setNetwork]);

  const disableDemoWallet = useCallback(() => {
    setDemoEnabled(false);
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("hisba.demoEnabled");
    }
  }, []);

  /** Connected real wallet + "Demo" network: no RPC read → auto-switch to mainnet for live PUSD. */
  useEffect(() => {
    if (!publicKey || network !== "demo") return;
    disableDemoWallet();
    setNetwork("mainnet");
  }, [publicKey, network, setNetwork, disableDemoWallet]);

  const resetDemoWallet = useCallback(() => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(`hisba.wallet.${DEMO_ADDRESS}`);
      window.localStorage.removeItem("hisba.receipts");
    }
    setReceipts([]);
    setHisbaWallet(deriveDemoWallet(DEMO_ADDRESS));
  }, []);

  const addReceipts = useCallback((rs: HisbaReceipt[]) => {
    setReceipts((prev) => {
      const next = [...rs, ...prev];
      if (typeof window !== "undefined") {
        window.localStorage.setItem("hisba.receipts", JSON.stringify(next));
      }
      return next;
    });
  }, []);

  const decreasePusd = useCallback(
    (n: number) => {
      setHisbaWallet((cur) => {
        if (!cur) return cur;
        const next = { ...cur, pusdBalance: Math.max(0, cur.pusdBalance - n) };
        if (typeof window !== "undefined" && (cur.address === DEMO_ADDRESS)) {
          window.localStorage.setItem(`hisba.wallet.${cur.address}`, JSON.stringify(next));
        }
        return next;
      });
    },
    [],
  );

  const walletAddress = realAddr ?? (demoEnabled ? DEMO_ADDRESS : null);

  const value: HisbaContextValue = {
    walletAddress,
    isDemo: !realAddr && demoEnabled,
    network,
    setNetwork,
    hisbaWallet,
    receipts,
    addReceipts,
    enableDemoWallet,
    disableDemoWallet,
    resetDemoWallet,
    decreasePusd,
    refreshBalance,
    loadingBalance,
    solBalance,
  };

  return <HisbaContext.Provider value={value}>{children}</HisbaContext.Provider>;
}

export function HisbaProviders({ children }: { children: ReactNode }) {
  const [network, setNetworkState] = useState<Network>("demo");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem("hisba.network") as Network | null;
    if (stored && (stored === "mainnet" || stored === "devnet" || stored === "demo")) {
      setNetworkState(stored);
    }
  }, []);

  const setNetwork = useCallback((n: Network) => {
    setNetworkState(n);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("hisba.network", n);
    }
  }, []);

  const endpoint = useMemo(() => getRpcEndpoint(network), [network]);
  const wallets = useMemo(() => [], []);

  return (
    <ConnectionProvider endpoint={endpoint}>
      <SolanaWalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>
          <HisbaInner network={network} setNetwork={setNetwork}>
            {children}
          </HisbaInner>
        </WalletModalProvider>
      </SolanaWalletProvider>
    </ConnectionProvider>
  );
}

export function useHisba() {
  const ctx = useContext(HisbaContext);
  if (!ctx) throw new Error("useHisba must be used within HisbaProviders");
  return ctx;
}

export { DEMO_ADDRESS };
