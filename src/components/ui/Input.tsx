"use client";

import { cn } from "@/lib/utils";
import { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Input label */
  label?: string;
  /** Helper text below input */
  helperText?: string;
  /** Error message */
  error?: string;
}

/**
 * Input Component
 * 
 * Clean input with:
 * - Clean borders
 * - Clear focus state
 * - Optional label and helper text
 * - Error state styling
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, helperText, error, className, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="mb-2 block text-sm font-medium text-[var(--foreground)]">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={cn(
            "w-full rounded-[6px] border bg-[var(--background-elevated)] px-4 py-3 text-base text-[var(--foreground)] transition-all duration-200 ease-in-out placeholder:text-[var(--foreground-muted)]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2",
            error
              ? "border-[var(--accent)] focus-visible:border-[var(--accent)]"
              : "border-[var(--border)] hover:border-[var(--foreground-secondary)] focus-visible:border-[var(--accent)]",
            className
          )}
          {...props}
        />
        {helperText && !error && (
          <p className="mt-2 text-sm text-[var(--foreground-muted)]">
            {helperText}
          </p>
        )}
        {error && (
          <p className="mt-2 text-sm text-[var(--accent)]">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
