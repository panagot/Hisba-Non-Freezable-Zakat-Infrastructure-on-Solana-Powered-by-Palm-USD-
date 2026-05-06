import { PublicKey } from "@solana/web3.js";

const SEED_PROGRAM_ID = new PublicKey("11111111111111111111111111111111");

const _cache = new Map<string, string>();

export function deriveRecipientPubkey(seed: string): string {
  const cached = _cache.get(seed);
  if (cached) return cached;

  let bump = 0;
  while (bump < 256) {
    try {
      const [pda] = PublicKey.findProgramAddressSync(
        [new Uint8Array(Buffer.from("hisba-recipient")), new Uint8Array(Buffer.from(seed)), new Uint8Array([bump])],
        SEED_PROGRAM_ID,
      );
      const s = pda.toBase58();
      _cache.set(seed, s);
      return s;
    } catch {
      bump++;
    }
  }
  throw new Error("Could not derive recipient pubkey for seed: " + seed);
}
