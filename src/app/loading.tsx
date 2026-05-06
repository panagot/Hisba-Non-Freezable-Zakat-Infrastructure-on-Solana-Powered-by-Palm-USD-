import { LogoMark } from "@/components/hisba/logo";

export default function Loading() {
  return (
    <div className="mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-4">
      <div className="animate-pulse">
        <LogoMark size={36} />
      </div>
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--foreground-dim)]">
        Loading…
      </p>
    </div>
  );
}
