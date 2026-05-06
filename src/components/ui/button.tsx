"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--primary)] text-black hover:bg-[#3ecf8e] btn-glow",
        outline:
          "border border-[var(--border-strong)] bg-transparent text-[var(--foreground)] hover:bg-[var(--background-elev)] hover:border-[var(--foreground-dim)]",
        ghost:
          "bg-transparent text-[var(--foreground-muted)] hover:bg-[var(--background-elev)] hover:text-[var(--foreground)]",
        gold:
          "bg-[var(--gold)] text-black hover:bg-[#e2bc6e] shadow-[0_0_0_1px_rgba(212,168,87,0.3),0_8px_24px_-8px_rgba(212,168,87,0.45)]",
        muted:
          "bg-[var(--background-elev)] border border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--background-elev-2)]",
        link:
          "bg-transparent text-[var(--primary)] underline-offset-4 hover:underline px-0",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 px-3 text-xs",
        lg: "h-12 px-6 text-base",
        xl: "h-14 px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
