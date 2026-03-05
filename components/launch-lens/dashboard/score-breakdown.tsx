"use client";

import { useEffect, useState } from "react";
import type { ValidationScores } from "../dashboard/types";

type NumberScoreKey = {
    [K in keyof ValidationScores]: ValidationScores[K] extends number ? K : never
  }[keyof ValidationScores];

  const SCORE_META: { key: keyof Omit<ValidationScores, "viability" | "confidence">; label: string; color: string }[] = [
    { key: "demand", label: "Demand", color: "#3B82F6" },
    { key: "competition", label: "Competition", color: "#8B5CF6" },
    { key: "differentiation", label: "Differentiation", color: "#06B6D4" },
    { key: "monetization_fit", label: "Monetization Fit", color: "#10B981" },
    { key: "execution_difficulty", label: "Execution Difficulty", color: "#F59E0B" },
    { key: "risk", label: "Risk", color: "#EF4444" },
  ];

function ScoreBar({
  label,
  value,
  color,
  delay,
}: {
  label: string;
  value: number;
  color: string;
  delay: number;
}) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setWidth(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);

  return (
    <div className="glass glass-hover rounded-xl p-4 transition-all duration-300">
      <div className="mb-2.5 flex items-center justify-between">
        <span className="text-xs font-medium text-muted-foreground">{label}</span>
        <span className="font-mono text-sm font-semibold text-foreground">{value}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-muted/80">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${width}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}

export function ScoreBreakdown({ scores }: { scores: ValidationScores }) {
  return (
    <div>
      <h3 className="mb-4 text-sm font-semibold text-foreground">Score Breakdown</h3>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SCORE_META.map((m, i) => (
          <ScoreBar
            key={m.key}
            label={m.label}
            value={Number(scores[m.key])}
            color={m.color}
            delay={200 + i * 100}
          />
        ))}
      </div>
    </div>
  );
}