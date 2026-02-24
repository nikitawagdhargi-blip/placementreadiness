"use client";

import { cn } from "@/lib/utils";

interface TopBarProps {
  /** Current step number */
  currentStep: number;
  /** Total number of steps */
  totalSteps: number;
  /** Current status of the workflow */
  status: "not-started" | "in-progress" | "shipped";
  className?: string;
}

/**
 * TopBar Component
 * 
 * Global navigation bar showing:
 * - Left: App name
 * - Center: Progress indicator (Step X / Y)
 * - Right: Status badge
 */
export function TopBar({
  currentStep,
  totalSteps,
  status,
  className,
}: TopBarProps) {
  const statusConfig = {
    "not-started": {
      label: "Not Started",
      className: "bg-[var(--border-subtle)] text-[var(--foreground-secondary)]",
    },
    "in-progress": {
      label: "In Progress",
      className: "bg-[var(--accent-light)] text-[var(--accent)]",
    },
    shipped: {
      label: "Shipped",
      className: "bg-[var(--success-light)] text-[var(--success)]",
    },
  };

  const currentStatus = statusConfig[status];

  return (
    <header
      className={cn(
        "w-full border-b border-[var(--border)] bg-[var(--background-elevated)]",
        className
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-6">
        {/* Left: App name */}
        <div className="flex items-center">
          <span className="font-[family-name:var(--font-serif)] text-lg font-semibold text-[var(--foreground)]">
            Job Notification App
          </span>
        </div>

        {/* Center: Progress indicator */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-[var(--foreground-muted)]">Step</span>
          <span className="text-sm font-medium text-[var(--foreground)]">
            {currentStep}
          </span>
          <span className="text-sm text-[var(--foreground-muted)]">/</span>
          <span className="text-sm text-[var(--foreground-muted)]">
            {totalSteps}
          </span>
        </div>

        {/* Right: Status badge */}
        <div
          className={cn(
            "rounded-full px-4 py-1.5 text-sm font-medium",
            currentStatus.className
          )}
        >
          {currentStatus.label}
        </div>
      </div>
    </header>
  );
}
