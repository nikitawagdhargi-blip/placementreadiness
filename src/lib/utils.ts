import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility function to merge Tailwind CSS classes with proper precedence.
 * Combines clsx for conditional classes and tailwind-merge for deduplication.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Spacing scale - use only these values:
 * 8px, 16px, 24px, 40px, 64px
 */
export const spacing = {
  1: "8px",
  2: "16px",
  3: "24px",
  4: "40px",
  5: "64px",
} as const;

/**
 * Transition presets
 */
export const transitions = {
  fast: "150ms ease-in-out",
  base: "200ms ease-in-out",
} as const;

/**
 * Border radius - consistent across all components
 */
export const radius = "6px";
