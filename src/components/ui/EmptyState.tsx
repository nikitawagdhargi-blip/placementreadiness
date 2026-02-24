"use client";

import { cn } from "@/lib/utils";
import { Button } from "./Button";

interface EmptyStateProps {
  /** Title for the empty state */
  title: string;
  /** Description explaining what the user can do */
  description: string;
  /** Primary action button text */
  actionLabel: string;
  /** Primary action handler */
  onAction: () => void;
  /** Optional secondary action */
  secondaryActionLabel?: string;
  /** Optional secondary action handler */
  onSecondaryAction?: () => void;
  className?: string;
}

/**
 * EmptyState Component
 * 
 * Empty states must:
 * - Guide the user to the next action
 * - Never leave blank screens
 * - Provide clear next steps
 */
export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-[6px] border border-dashed border-[var(--border)] bg-[var(--background)] p-10 text-center",
        className
      )}
    >
      {/* Empty state icon */}
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--border-subtle)] text-[var(--foreground-muted)]">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20 7L12 3L4 7M20 7L12 11M20 7V17L12 21M12 11L4 7M12 11V21M4 7V17L12 21"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <h3 className="mb-2 font-[family-name:var(--font-serif)] text-xl font-semibold text-[var(--foreground)]">
        {title}
      </h3>
      <p className="mb-6 max-w-md text-[var(--foreground-secondary)]">
        {description}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button variant="primary" onClick={onAction}>
          {actionLabel}
        </Button>
        {secondaryActionLabel && onSecondaryAction && (
          <Button variant="secondary" onClick={onSecondaryAction}>
            {secondaryActionLabel}
          </Button>
        )}
      </div>
    </div>
  );
}
