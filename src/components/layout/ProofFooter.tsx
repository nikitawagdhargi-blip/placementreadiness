"use client";

import { cn } from "@/lib/utils";

interface ProofFooterProps {
  /** Checklist items with their completion status */
  items: {
    label: string;
    checked: boolean;
  }[];
  className?: string;
}

/**
 * ProofFooter Component
 * 
 * Checklist-style footer showing completion status:
 * □ UI Built
 * □ Logic Working
 * □ Test Passed
 * □ Deployed
 */
export function ProofFooter({ items, className }: ProofFooterProps) {
  return (
    <footer
      className={cn(
        "w-full border-t border-[var(--border)] bg-[var(--background)] py-6",
        className
      )}
    >
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="flex flex-wrap items-center gap-8">
          {items.map((item, index) => (
            <div
              key={index}
              className={cn(
                "flex items-center gap-3",
                item.checked
                  ? "text-[var(--success)]"
                  : "text-[var(--foreground-muted)]"
              )}
            >
              {/* Checkbox icon */}
              <span
                className={cn(
                  "flex h-5 w-5 items-center justify-center rounded border",
                  item.checked
                    ? "border-[var(--success)] bg-[var(--success)] text-white"
                    : "border-[var(--border)]"
                )}
              >
                {item.checked && (
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 6L5 9L10 3"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </span>
              <span className="text-sm font-medium">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
