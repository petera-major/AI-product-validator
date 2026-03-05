"use client";

import { useEffect, useState } from "react";

function getScoreLabel(score: number) {
  if (score >= 75) return { text: "Strong", color: "#10B981" };
  if (score >= 50) return { text: "Moderate", color: "#F59E0B" };
  return { text: "Weak", color: "#EF4444" };
}

export function ViabilityScore({ score }: { score: number }) {
  const [mounted, setMounted] = useState(false);
  const size = 220;
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;
  const offset = circumference - progress;
  const label = getScoreLabel(score);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="glass rounded-2xl p-8 text-center">
      <p className="mb-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        Viability Score
      </p>

      <div className="relative mx-auto my-6 inline-flex items-center justify-center" style={{ width: size, height: size }}>
        {/* Outer glow */}
        <div
          className="pointer-events-none absolute inset-0 rounded-full animate-pulse-glow"
          style={{
            boxShadow: `0 0 40px ${label.color}30, 0 0 80px ${label.color}15`,
          }}
        />

        <svg width={size} height={size} className="-rotate-90">
          <defs>
            <linearGradient id="viabilityGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
            <filter id="scoreGlow">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(51,65,85,0.25)"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="url(#viabilityGrad)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={mounted ? offset : circumference}
            filter="url(#scoreGlow)"
            className="transition-[stroke-dashoffset] duration-[2000ms] ease-out"
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-6xl font-bold tracking-tight text-foreground">{score}</span>
          <span className="text-sm text-muted-foreground">{"/ 100"}</span>
        </div>
      </div>

      <span
        className="inline-block rounded-full px-4 py-1.5 text-xs font-semibold"
        style={{
          backgroundColor: `${label.color}15`,
          color: label.color,
          border: `1px solid ${label.color}30`,
        }}
      >
        {label.text} Viability
      </span>
    </div>
  );
}
