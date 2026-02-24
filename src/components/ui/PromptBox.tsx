"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";
import { Button } from "./Button";

interface PromptBoxProps {
  /** The prompt text to display and copy */
  prompt: string;
  /** Optional label above the prompt */
  label?: string;
  className?: string;
}

/**
 * PromptBox Component
 * 
 * Copyable prompt box for the secondary panel:
 * - Displays a code/prompt block
 * - Copy to clipboard functionality
 * - Styled consistently with the design system
 */
export function PromptBox({ prompt, label, className }: PromptBoxProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <div className={cn("w-full", className)}>
      {label && (
        <label className="mb-2 block text-sm font-medium text-[var(--foreground)]">
          {label}
        </label>
      )}
      <div className="relative">
        <div className="rounded-[6px] border border-[var(--border)] bg-[var(--background)] p-4">
          <pre className="overflow-x-auto whitespace-pre-wrap break-all text-sm text-[var(--foreground-secondary)] font-mono leading-relaxed">
            {prompt}
          </pre>
        </div>
        <div className="absolute right-3 top-3">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleCopy}
            className="h-8 px-3 text-xs"
          >
            {copied ? (
              <>
                <svg
                  className="mr-1.5 h-3.5 w-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                Copied
              </>
            ) : (
              <>
                <svg
                  className="mr-1.5 h-3.5 w-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
                Copy
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
