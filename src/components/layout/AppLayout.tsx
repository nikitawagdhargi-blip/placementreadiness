"use client";

import { ReactNode } from "react";
import { TopBar } from "./TopBar";
import { ContextHeader } from "./ContextHeader";
import { Workspace } from "./Workspace";
import { ProofFooter } from "./ProofFooter";

interface AppLayoutProps {
  /** TopBar props */
  currentStep: number;
  totalSteps: number;
  status: "not-started" | "in-progress" | "shipped";
  /** ContextHeader props */
  headline: string;
  subtext: string;
  /** Workspace content */
  primary: ReactNode;
  secondary: ReactNode;
  /** Footer checklist items */
  footerItems: {
    label: string;
    checked: boolean;
  }[];
}

/**
 * AppLayout Component
 * 
 * Complete page layout following the global structure:
 * [Top Bar] → [Context Header] → [Primary Workspace (70%)] + [Secondary Panel (30%)] → [Proof Footer]
 */
export function AppLayout({
  currentStep,
  totalSteps,
  status,
  headline,
  subtext,
  primary,
  secondary,
  footerItems,
}: AppLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Top Bar */}
      <TopBar
        currentStep={currentStep}
        totalSteps={totalSteps}
        status={status}
      />

      {/* Context Header */}
      <ContextHeader headline={headline} subtext={subtext} />

      {/* Workspace */}
      <div className="flex-1">
        <Workspace primary={primary} secondary={secondary} />
      </div>

      {/* Proof Footer */}
      <ProofFooter items={footerItems} />
    </div>
  );
}
