"use client";

import {
  FileText,
  TrendingUp,
  Users,
  AlertTriangle,
  DollarSign,
  Map,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Clock,
  Rocket,
  Target,
} from "lucide-react";
import type { ValidationResult } from "./types";

function SectionHeader({ icon: Icon, label, color }: { icon: React.ElementType; label: string; color: string }) {
  return (
    <div className="mb-5 flex items-center gap-2.5">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ backgroundColor: `${color}15` }}>
        <Icon className="h-4 w-4" style={{ color }} />
      </div>
      <h3 className="text-base font-semibold text-foreground">{label}</h3>
    </div>
  );
}

export function ExecutiveSummary({ summary }: { summary: string }) {
  return (
    <div className="glass glass-hover rounded-2xl p-6 transition-all duration-300">
      <SectionHeader icon={FileText} label="Executive Summary" color="#3B82F6" />
      <p className="text-sm leading-relaxed text-muted-foreground">{summary}</p>
    </div>
  );
}

export function MarketDemandSection({ demand }: { demand: ValidationResult["market_demand"] }) {
  return (
    <div className="glass glass-hover rounded-2xl p-6 transition-all duration-300">
      <SectionHeader icon={TrendingUp} label="Market Demand" color="#10B981" />
      <div className="mb-5">
        <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground/70">Signals</p>
        <ul className="flex flex-col gap-2">
          {demand.signals.map((s, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#10B981]" />
              <span className="text-sm text-muted-foreground">{s}</span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="mb-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground/70">Positioning</p>
        {Array.isArray(demand.positioning) ? (
          <ul className="flex flex-col gap-2">
            {demand.positioning.map((p, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                <span className="text-sm text-muted-foreground">{p}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm leading-relaxed text-muted-foreground">{demand.positioning}</p>
        )}
      </div>
    </div>
  );
}

export function CompetitorsSection({ competitors }: { competitors: ValidationResult["competitors"] }) {
  return (
    <div className="glass glass-hover rounded-2xl p-6 transition-all duration-300">
      <SectionHeader icon={Users} label="Competitors" color="#8B5CF6" />
      <div className="flex flex-col gap-3">
        {competitors.map((c, i) => (
          <div
            key={i}
            className="rounded-xl border border-border/50 bg-[#0F172A]/60 p-4 transition-all hover:border-[#8B5CF6]/20"
          >
            <div className="mb-2 flex items-center gap-2">
              <Target className="h-3.5 w-3.5 text-[#8B5CF6]" />
              <span className="text-sm font-semibold text-foreground">{c.name}</span>
            </div>
            <p className="mb-1.5 text-xs text-muted-foreground">
            <span className="text-muted-foreground/60">Similarity:</span> {c.why_similar}            </p>
            <div className="flex items-start gap-2 rounded-lg bg-[#8B5CF6]/5 px-3 py-2">
              <ArrowRight className="mt-0.5 h-3 w-3 shrink-0 text-[#8B5CF6]" />
              <p className="text-xs text-[#8B5CF6]/80">{c.differentiation_tip}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RisksSection({ risks }: { risks: string[] }) {
  return (
    <div className="glass glass-hover rounded-2xl p-6 transition-all duration-300">
      <SectionHeader icon={AlertTriangle} label="Risks & Red Flags" color="#EF4444" />
      <ul className="flex flex-col gap-2.5">
        {risks.map((r, i) => (
          <li key={i} className="flex items-start gap-2.5">
            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#EF4444]/70" />
            <span className="text-sm text-muted-foreground">{r}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function MonetizationSection({ monetization }: { monetization: ValidationResult["monetization"] }) {
  return (
    <div className="glass glass-hover rounded-2xl p-6 transition-all duration-300">
      <SectionHeader icon={DollarSign} label="Monetization" color="#F59E0B" />
      <div className="mb-5">
        <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground/70">Models</p>
        <div className="flex flex-wrap gap-2">
          {monetization.models.map((m, i) => (
            <span
              key={i}
              className="rounded-lg border border-[#F59E0B]/20 bg-[#F59E0B]/5 px-3 py-1.5 text-xs font-medium text-[#F59E0B]"
            >
              {m}
            </span>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground/70">Suggested Pricing</p>
        {Array.isArray(monetization.suggested_pricing) ? (
          <ul className="flex flex-col gap-2">
            {monetization.suggested_pricing.map((p, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F59E0B]" />
                <span className="text-sm text-muted-foreground">{p}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm leading-relaxed text-muted-foreground">{monetization.suggested_pricing}</p>
        )}
      </div>
    </div>
  );
}

const PHASES = [
  { key: "2_weeks" as const, label: "2 Weeks", icon: Rocket, color: "#3B82F6" },
  { key: "30_days" as const, label: "30 Days", icon: Clock, color: "#8B5CF6" },
  { key: "90_days" as const, label: "90 Days", icon: Map, color: "#06B6D4" },
];

export function MvpRoadmapSection({ roadmap }: { roadmap: ValidationResult["mvp_roadmap"] }) {
  return (
    <div className="glass glass-hover rounded-2xl p-6 transition-all duration-300">
      <SectionHeader icon={Map} label="MVP Roadmap" color="#06B6D4" />
      <div className="flex flex-col gap-5">
        {PHASES.map((phase) => {
          const items = roadmap[phase.key];
          if (!items || items.length === 0) return null;
          const PhaseIcon = phase.icon;
          return (
            <div key={phase.key} className="relative flex gap-4">
              {/* Timeline dot + line */}
              <div className="flex flex-col items-center">
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-full"
                  style={{ backgroundColor: `${phase.color}15` }}
                >
                  <PhaseIcon className="h-4 w-4" style={{ color: phase.color }} />
                </div>
                <div className="h-full w-px bg-border/60" />
              </div>
              {/* Content */}
              <div className="flex-1 pb-2">
                <span
                  className="mb-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold"
                  style={{ backgroundColor: `${phase.color}10`, color: phase.color }}
                >
                  {phase.label}
                </span>
                <ul className="flex flex-col gap-1.5">
                  {items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground/50" />
                      <span className="text-sm text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function NextActionsSection({ actions }: { actions: string[] }) {
  return (
    <div className="glass glass-hover rounded-2xl p-6 transition-all duration-300">
      <SectionHeader icon={CheckCircle2} label="Next Actions" color="#10B981" />
      <ul className="flex flex-col gap-3">
        {actions.map((a, i) => (
          <li
            key={i}
            className="flex items-start gap-3 rounded-xl border border-border/50 bg-[#0F172A]/60 px-4 py-3 transition-all hover:border-[#10B981]/20"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
            <span className="text-sm text-muted-foreground">{a}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
