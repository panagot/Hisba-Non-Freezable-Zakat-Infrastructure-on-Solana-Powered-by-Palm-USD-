import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className, asLink = true }: { className?: string; asLink?: boolean }) {
  const inner = (
    <span className={cn("flex items-center gap-2.5 font-medium tracking-tight", className)}>
      <LogoMark />
      <span className="flex items-baseline gap-1.5">
        <span className="text-[15px] font-semibold tracking-[-0.02em] text-[var(--foreground)]">
          Hisba
        </span>
        <span className="text-[10px] uppercase tracking-[0.18em] text-[var(--foreground-dim)]">
          /حسبة
        </span>
      </span>
    </span>
  );
  if (!asLink) return inner;
  return <Link href="/">{inner}</Link>;
}

export function LogoMark({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="9"
        stroke="url(#hg)"
        strokeWidth="1.2"
        fill="rgba(47, 179, 122, 0.05)"
      />
      <path
        d="M10 22V10M22 22V10M10 16H22"
        stroke="var(--primary)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="16" cy="16" r="2.2" fill="var(--gold)" />
      <defs>
        <linearGradient id="hg" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--primary)" stopOpacity="0.6" />
          <stop offset="1" stopColor="var(--gold)" stopOpacity="0.4" />
        </linearGradient>
      </defs>
    </svg>
  );
}
