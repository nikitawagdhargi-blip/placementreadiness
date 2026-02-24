"use client";

import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface WorkspaceProps {
  /** Content for the primary workspace area (70%) */
  primary: ReactNode;
  /** Content for the secondary panel (30%) */
  secondary: ReactNode;
  className?: string;
}

/**
 * Workspace Component
 * 
 * Two-column layout:
 * - Primary Workspace (70%): Clean cards, predictable components
 * - Secondary Panel (30%): Step explanation, copyable prompts
 */
export function Workspace({ primary, secondary, className }: WorkspaceProps) {
  return (
    <div
      className={cn(
        "mx-auto flex min-h-[calc(100vh-280px)] max-w-[1400px] gap-10 px-6 py-10",
        className
      )}
    >
      {/* Primary Workspace - 70% */}
      <main className="flex-[0.7] min-w-0">{primary}</main>

      {/* Secondary Panel - 30% */}
      <aside className="flex-[0.3] min-w-0">{secondary}</aside>
    </div>
  );
}
