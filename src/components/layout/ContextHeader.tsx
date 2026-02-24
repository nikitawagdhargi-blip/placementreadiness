"use client";

import { cn } from "@/lib/utils";

interface ContextHeaderProps {
  /** Large serif headline */
  headline: string;
  /** One-line subtext explaining the purpose */
  subtext: string;
  className?: string;
}

/**
 * ContextHeader Component
 * 
 * Page header with:
 * - Large serif headline
 * - One-line subtext
 * - Clear purpose, no hype language
 */
export function ContextHeader({
  headline,
  subtext,
  className,
}: ContextHeaderProps) {
  return (
    <div className={cn("border-b border-[var(--border)] bg-[var(--background)] py-10", className)}>
      <div className="mx-auto max-w-[1400px] px-6">
        <h1 className="mb-3 font-[family-name:var(--font-serif)] text-4xl font-semibold tracking-tight text-[var(--foreground)]">
          {headline}
        </h1>
        <p className="text-lg text-[var(--foreground-secondary)]">
          {subtext}
        </p>
      </div>
    </div>
  );
}
