"use client";

import { useEffect, useState } from "react";
import { ArrowRight, TrendingUp, Shield, Zap } from "lucide-react";

function ScoreRing({ score, size = 200, strokeWidth = 10 }: { score: number; size?: number; strokeWidth?: number }) {
  const [mounted, setMounted] = useState(false);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;
  const offset = circumference - progress;

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(51,65,85,0.3)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#scoreGradient)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={mounted ? offset : circumference}
          filter="url(#glow)"
          className="transition-[stroke-dashoffset] duration-[2000ms] ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-5xl font-bold tracking-tight text-foreground">{score}</span>
        <span className="text-sm text-muted-foreground">{"/ 100"}</span>
      </div>
    </div>
  );
}

function MiniMetric({ icon: Icon, label, value, color }: { icon: React.ElementType; label: string; value: string; color: string }) {
  return (
    <div className="glass glass-hover flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-300">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg" style={{ backgroundColor: `${color}20` }}>
        <Icon className="h-4 w-4" style={{ color }} />
      </div>
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm font-semibold text-foreground">{value}</p>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-24">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
      <div className="pointer-events-none absolute top-0 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.12)_0%,transparent_70%)]" />
      <div className="pointer-events-none absolute top-1/3 right-0 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.08)_0%,transparent_70%)]" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-16 px-6 py-20 lg:flex-row lg:items-center lg:gap-20 lg:py-28">
        <div className="flex max-w-2xl flex-1 flex-col items-center text-center lg:items-start lg:text-left">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-xs text-muted-foreground animate-fade-up">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
            AI-Powered Validation Engine
          </div>

          <h1 className="mb-6 text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Validate before
            <br />
            you{" "}
            <span className="bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent">
              build.
            </span>
          </h1>

          <p className="mb-8 max-w-lg text-lg leading-relaxed text-muted-foreground animate-fade-up" style={{ animationDelay: "0.2s" }}>
            LaunchLens runs your startup idea through a 6-stage AI pipeline. Get a Viability Score, demand insights, competitor mapping, and an MVP roadmap — in seconds.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row animate-fade-up" style={{ animationDelay: "0.3s" }}>
            <a
              href="#cta"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] px-6 py-3 text-sm font-medium text-white transition-all hover:shadow-[0_0_30px_rgba(59,130,246,0.4)]"
            >
              Analyze Your Idea
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#pipeline"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary px-6 py-3 text-sm font-medium text-foreground transition-all hover:border-[#3B82F6]/30 hover:bg-secondary/80"
            >
              See How It Works
            </a>
          </div>

          <div className="mt-10 flex items-center gap-2 text-xs text-muted-foreground animate-fade-up" style={{ animationDelay: "0.4s" }}>
            <div className="flex -space-x-2">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-background text-[8px] font-medium text-foreground"
                  style={{ backgroundColor: ["#3B82F6", "#8B5CF6", "#06B6D4", "#10B981"][i] }}
                >
                  {["JM", "AK", "SR", "PL"][i]}
                </div>
              ))}
            </div>
            <span>2,400+ ideas validated this month</span>
          </div>
        </div>

        <div className="relative flex-shrink-0 animate-fade-up animate-float" style={{ animationDelay: "0.3s" }}>
          <div className="glass rounded-2xl p-8 shadow-2xl" style={{ boxShadow: "0 0 60px rgba(59,130,246,0.08), 0 0 120px rgba(139,92,246,0.05)" }}>
            <div className="mb-2 flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Viability Score</p>
                <p className="text-sm font-medium text-foreground">AI SaaS for Email</p>
              </div>
              <span className="rounded-full border border-[#10B981]/30 bg-[#10B981]/10 px-2.5 py-0.5 text-xs font-medium text-[#10B981]">
                Viable
              </span>
            </div>

            <div className="my-6 flex justify-center">
              <ScoreRing score={74} />
            </div>

            <div className="flex flex-col gap-2">
              <MiniMetric icon={TrendingUp} label="Market Demand" value="High — Growing 23% YoY" color="#3B82F6" />
              <MiniMetric icon={Shield} label="Risk Level" value="Medium — 3 critical risks" color="#F59E0B" />
              <MiniMetric icon={Zap} label="MVP Timeline" value="6 weeks estimated" color="#8B5CF6" />
            </div>
          </div>

          <div className="pointer-events-none absolute -inset-px -z-10 rounded-2xl bg-gradient-to-r from-[#3B82F6]/20 to-[#8B5CF6]/20 blur-xl" />
        </div>
      </div>
    </section>
  );
}
