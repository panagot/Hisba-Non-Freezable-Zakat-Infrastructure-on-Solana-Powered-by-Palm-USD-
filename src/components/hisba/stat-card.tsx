import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  sub,
  icon,
  accent = "default",
  className,
}: {
  label: string;
  value: ReactNode;
  sub?: ReactNode;
  icon?: ReactNode;
  accent?: "default" | "gold" | "primary";
  className?: string;
}) {
  const accentColor =
    accent === "gold" ? "text-[var(--gold)]" : accent === "primary" ? "text-[var(--primary)]" : "text-[var(--foreground)]";
  return (
    <div className={cn("surface flex flex-col gap-3 p-5", className)}>
      <div className="flex items-start justify-between gap-3">
        <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--foreground-dim)]">
          {label}
        </p>
        {icon && <div className="text-[var(--foreground-dim)]">{icon}</div>}
      </div>
      <div className={cn("font-mono text-2xl font-medium tabular-nums", accentColor)}>
        {value}
      </div>
      {sub && <div className="text-xs text-[var(--foreground-muted)]">{sub}</div>}
    </div>
  );
}
