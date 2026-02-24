"use client";

import { cn } from "@/lib/utils";
import { Button } from "./Button";

interface ErrorStateProps {
  /** Error title - clearly explains what went wrong */
  title: string;
  /** Detailed explanation of the error and how to fix it */
  description: string;
  /** Optional action button text */
  actionLabel?: string;
  /** Optional action handler */
  onAction?: () => void;
  className?: string;
}

/**
 * ErrorState Component
 * 
 * Error states must:
 * - Clearly explain what went wrong
 * - Explain how to fix it
 * - Never blame the user
 */
export function ErrorState({
  title,
  description,
  actionLabel,
  onAction,
  className,
}: ErrorStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-[6px] border border-[var(--accent)] bg-[var(--accent-light)] p-10 text-center",
        className
      )}
    >
      {/* Error icon */}
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent)] text-white">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 8V12M12 16H12.01M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 8V12M12 16H12.01"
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

      {actionLabel && onAction && (
        <Button variant="primary" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
