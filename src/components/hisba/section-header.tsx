import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeader({
  marker,
  title,
  description,
  align = "left",
  children,
  className,
}: {
  marker?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start",
        className,
      )}
    >
      {marker && <span className="label-marker">{marker}</span>}
      <h2 className="font-serif text-3xl leading-[1.05] tracking-tight text-balance text-[var(--foreground)] sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className={cn("max-w-2xl text-base leading-relaxed text-[var(--foreground-muted)]", align === "center" && "mx-auto")}>
          {description}
        </p>
      )}
      {children}
    </div>
  );
}
