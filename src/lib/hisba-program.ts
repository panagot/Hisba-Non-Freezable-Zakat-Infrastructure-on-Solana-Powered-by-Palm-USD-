import { pseudoSig } from "./utils";
import { HISBA } from "./constants";

export type HisbaWallet = {
  address: string;
  pusdBalance: number;
  otherZakatable: number;
  hawlStartedAt: string;
};

export type HisbaReceipt = {
  pda: string;
  txSig: string;
  payer: string;
  recipient: string;
  recipientPda: string;
  amount: number;
  timestamp: string;
  zakatYear: number;
  shariahCertId: string;
};

export function deriveDemoWallet(address: string): HisbaWallet {
  let h = 0;
  for (let i = 0; i < address.length; i++) {
    h = (h << 5) - h + address.charCodeAt(i);
    h |= 0;
  }
  const seeded = Math.abs(h);
  const pusd = 8_500 + (seeded % 42_000);
  const other = (seeded % 12_000) + 2_500;
  const daysAgoHawl = (seeded % 280) + 90;
  const hawlStart = new Date(Date.now() - daysAgoHawl * 86400 * 1000).toISOString();
  return {
    address,
    pusdBalance: pusd,
    otherZakatable: other,
    hawlStartedAt: hawlStart,
  };
}

export function deriveReceiptPda(payer: string, recipient: string, ts: number): string {
  const seed = `${HISBA.programId}:receipt:${payer}:${recipient}:${ts}`;
  return pseudoSig(seed).slice(0, 44);
}

export async function simulateDistribution(
  payer: string,
  distributions: { recipientId: string; recipientPda: string; recipientName: string; amount: number }[],
  opts?: { latencyMs?: number },
): Promise<HisbaReceipt[]> {
  await new Promise((r) => setTimeout(r, opts?.latencyMs ?? 1400));
  const ts = Date.now();
  const year = new Date().getFullYear();
  return distributions.map((d, i) => {
    const seed = `${payer}:${d.recipientId}:${ts}:${i}`;
    return {
      pda: deriveReceiptPda(payer, d.recipientPda, ts + i),
      txSig: pseudoSig(seed),
      payer,
      recipient: d.recipientName,
      recipientPda: d.recipientPda,
      amount: d.amount,
      timestamp: new Date(ts).toISOString(),
      zakatYear: year,
      shariahCertId: `AAOIFI-${1 + (Math.abs(ts) % 5)}-${year}`,
    };
  });
}
