"use client";

import { useEffect, useState } from "react";
import { Copy, Download, Shield } from "lucide-react";
import type { ValidationResult } from "../dashboard/types";
import { EmptyState } from "../dashboard/empty-state";
import { ViabilityScore } from "../dashboard/viability-score";
import { ScoreBreakdown } from "../dashboard/score-breakdown";
import { ScoreRadar } from "../dashboard/score-radar";
import { ExecutiveSummary, MarketDemandSection, CompetitorsSection, RisksSection, MonetizationSection, MvpRoadmapSection, NextActionsSection, } from "../dashboard/section-cards";

function getConfidence(score: number): { label: string; color: string } {
  if (score >= 75) return { label: "High", color: "#10B981" };
  if (score >= 45) return { label: "Medium", color: "#F59E0B" };
  return { label: "Low", color: "#EF4444" };
}

export function DashboardResults() {
  const [data, setData] = useState<ValidationResult | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("launchlens_result");
      if (raw) {
        setData(JSON.parse(raw) as ValidationResult);
      }
    } catch {
    }
  }, []);

  if (!data) return <EmptyState />;

  const confidence = {
    label: data.scores.confidence,
    color:
      data.scores.confidence === "High"
        ? "#10B981"
        : data.scores.confidence === "Medium"
        ? "#F59E0B"
        : "#EF4444",
  };

  function handleCopy() {
    if (!data) return;
    navigator.clipboard.writeText(data.summary).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Validation Report
            </h1>
            <div className="mt-1.5 flex items-center gap-2">
              <Shield className="h-3.5 w-3.5 text-muted-foreground/50" />
              <span className="text-xs text-muted-foreground">AI-generated analysis</span>
            </div>
          </div>
          <span
            className="rounded-full px-3 py-1 text-xs font-semibold"
            style={{
              backgroundColor: `${confidence.color}15`,
              color: confidence.color,
              border: `1px solid ${confidence.color}30`,
            }}
          >
            {confidence.label} Confidence
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-3.5 py-2 text-xs font-medium text-foreground transition-all hover:border-[#3B82F6]/30 hover:bg-secondary/80"
          >
            <Copy className="h-3.5 w-3.5" />
            {copied ? "Copied!" : "Copy Summary"}
          </button>
          <button
            disabled
            className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-border bg-secondary px-3.5 py-2 text-xs font-medium text-muted-foreground opacity-50"
          >
            <Download className="h-3.5 w-3.5" />
            Download PDF
          </button>
        </div>
      </div>

      <div className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
        <ViabilityScore score={data.scores.viability} />
        </div>
        <div className="lg:col-span-3">
          <ScoreRadar scores={data.scores} />
        </div>
      </div>

      <div className="mb-10">
        <ScoreBreakdown scores={data.scores} />
      </div>

      <div className="flex flex-col gap-6">
      <ExecutiveSummary summary={data.summary} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <RisksSection risks={data.risks} />
        <NextActionsSection actions={data.next_actions} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <MarketDemandSection demand={data.market_demand} />
        <CompetitorsSection competitors={data.competitors} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <MonetizationSection monetization={data.monetization} />
      </div>

      <MvpRoadmapSection roadmap={data.mvp_roadmap} />
    </div>
    </div>
  );
}
