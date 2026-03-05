"use client";

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";
import type { ValidationScores } from "../dashboard/types";

export function ScoreRadar({ scores }: { scores: ValidationScores }) {
  const data = [
    { dim: "Demand", value: scores.demand },
    { dim: "Compete", value: scores.competition },
    { dim: "Differ.", value: scores.differentiation },
    { dim: "Monetize", value: scores.monetization_fit },
    { dim: "Exec.", value: scores.execution_difficulty },
    { dim: "Risk", value: scores.risk },
  ];

  return (
    <div className="glass rounded-xl p-6">
      <h3 className="mb-2 text-center text-sm font-semibold text-foreground">
        Multi-Dimensional Analysis
      </h3>
      <ResponsiveContainer width="100%" height={300}>
        <RadarChart data={data} cx="50%" cy="50%" outerRadius="70%">
          <PolarGrid stroke="rgba(51,65,85,0.35)" />
          <PolarAngleAxis dataKey="dim" tick={{ fill: "#94A3B8", fontSize: 11 }} />
          <defs>
            <linearGradient id="dashRadarFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.6} />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0.15} />
            </linearGradient>
          </defs>
          <Radar
            dataKey="value"
            stroke="#3B82F6"
            fill="url(#dashRadarFill)"
            fillOpacity={0.4}
            strokeWidth={2}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
