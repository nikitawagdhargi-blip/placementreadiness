"use client";

import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  /** Optional card header */
  header?: ReactNode;
  /** Optional card footer */
  footer?: ReactNode;
}

/**
 * Card Component
 * 
 * Clean card with:
 * - Subtle border
 * - No drop shadows
 * - Optional header and footer
 */
export function Card({ children, className, header, footer }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[6px] border border-[var(--border)] bg-[var(--background-elevated)]",
        className
      )}
    >
      {header && (
        <div className="border-b border-[var(--border)] px-6 py-4">{header}</div>
      )}
      <div className={cn("px-6 py-6", !header && "pt-6", !footer && "pb-6")}>
        {children}
      </div>
      {footer && (
        <div className="border-t border-[var(--border)] px-6 py-4">{footer}</div>
      )}
    </div>
  );
}

/**
 * CardContent - Simple card content wrapper
 */
export function CardContent({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("px-6 py-6", className)}>{children}</div>;
}
