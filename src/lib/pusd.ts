import {
  Connection,
  PublicKey,
  Transaction,
  TransactionInstruction,
} from "@solana/web3.js";
import {
  TOKEN_PROGRAM_ID,
  getAssociatedTokenAddress,
  createTransferCheckedInstruction,
  createAssociatedTokenAccountInstruction,
  getAccount,
} from "@solana/spl-token";
import { PUSD } from "./constants";

export type Network = "mainnet" | "devnet" | "demo";

export const NETWORK_LABEL: Record<Network, string> = {
  mainnet: "Solana Mainnet",
  devnet: "Solana Devnet",
  demo: "Demo Mode",
};

export const NETWORK_BADGE: Record<Network, { tone: "primary" | "gold"; label: string }> = {
  mainnet: { tone: "primary", label: "Mainnet · Real PUSD" },
  devnet: { tone: "gold", label: "Devnet · Test PUSD" },
  demo: { tone: "gold", label: "Demo · Simulated" },
};

const RPC_ENDPOINTS: Record<Network, string> = {
  mainnet: "https://api.mainnet-beta.solana.com",
  devnet: "https://api.devnet.solana.com",
  demo: "https://api.devnet.solana.com",
};

export const PUSD_MINT_MAINNET = new PublicKey(PUSD.mintSolana);

export function getRpcEndpoint(network: Network): string {
  return RPC_ENDPOINTS[network];
}

export function getConnection(network: Network): Connection {
  return new Connection(RPC_ENDPOINTS[network], "confirmed");
}

export async function fetchPusdBalance(
  connection: Connection,
  owner: PublicKey,
  mint: PublicKey = PUSD_MINT_MAINNET,
): Promise<number> {
  try {
    const ata = await getAssociatedTokenAddress(mint, owner);
    const account = await getAccount(connection, ata);
    return Number(account.amount) / Math.pow(10, PUSD.decimals);
  } catch {
    return 0;
  }
}

export async function fetchSolBalance(
  connection: Connection,
  owner: PublicKey,
): Promise<number> {
  try {
    const lamports = await connection.getBalance(owner);
    return lamports / 1_000_000_000;
  } catch {
    return 0;
  }
}

export type DistributionLeg = {
  recipientName: string;
  recipientAddress: string;
  amount: number;
};

export type BuiltDistribution = {
  transaction: Transaction;
  instructions: TransactionInstruction[];
  legs: Array<DistributionLeg & { recipientATA: string; needsAtaCreation: boolean }>;
  estimatedFeeSOL: number;
};

export async function buildDistributionTransaction(
  connection: Connection,
  payer: PublicKey,
  legs: DistributionLeg[],
  mint: PublicKey = PUSD_MINT_MAINNET,
): Promise<BuiltDistribution> {
  const instructions: TransactionInstruction[] = [];
  const enrichedLegs: BuiltDistribution["legs"] = [];

  const payerATA = await getAssociatedTokenAddress(mint, payer);

  for (const leg of legs) {
    let recipientPub: PublicKey;
    try {
      recipientPub = new PublicKey(leg.recipientAddress);
    } catch {
      throw new Error(`Invalid recipient address: ${leg.recipientAddress}`);
    }
    const recipientATA = await getAssociatedTokenAddress(mint, recipientPub);

    let needsAtaCreation = false;
    try {
      await getAccount(connection, recipientATA);
    } catch {
      needsAtaCreation = true;
      instructions.push(
        createAssociatedTokenAccountInstruction(payer, recipientATA, recipientPub, mint),
      );
    }

    const baseUnits = BigInt(Math.round(leg.amount * Math.pow(10, PUSD.decimals)));
    instructions.push(
      createTransferCheckedInstruction(
        payerATA,
        mint,
        recipientATA,
        payer,
        baseUnits,
        PUSD.decimals,
        [],
        TOKEN_PROGRAM_ID,
      ),
    );

    enrichedLegs.push({
      ...leg,
      recipientATA: recipientATA.toBase58(),
      needsAtaCreation,
    });
  }

  const transaction = new Transaction();
  transaction.add(...instructions);
  transaction.feePayer = payer;
  const { blockhash } = await connection.getLatestBlockhash("confirmed");
  transaction.recentBlockhash = blockhash;

  const estimatedFeeSOL =
    (5000 * instructions.length + 2_039_280 * enrichedLegs.filter((l) => l.needsAtaCreation).length) /
    1_000_000_000;

  return { transaction, instructions, legs: enrichedLegs, estimatedFeeSOL };
}

export function explorerTxUrl(sig: string, network: Network): string {
  const cluster = network === "mainnet" ? "" : "?cluster=devnet";
  return `https://solscan.io/tx/${sig}${cluster}`;
}

export function explorerAddressUrl(address: string, network: Network): string {
  const cluster = network === "mainnet" ? "" : "?cluster=devnet";
  return `https://solscan.io/account/${address}${cluster}`;
}
