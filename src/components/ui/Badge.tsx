"use client";

import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  /** Visual style variant */
  variant?: "default" | "accent" | "success" | "warning" | "muted";
  className?: string;
}

/**
 * Badge Component
 * 
 * Small status indicator with consistent styling
 */
export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  const variants = {
    default:
      "bg-[var(--border-subtle)] text-[var(--foreground-secondary)]",
    accent: "bg-[var(--accent-light)] text-[var(--accent)]",
    success: "bg-[var(--success-light)] text-[var(--success)]",
    warning: "bg-[var(--warning-light)] text-[var(--warning)]",
    muted: "bg-transparent border border-[var(--border)] text-[var(--foreground-muted)]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
