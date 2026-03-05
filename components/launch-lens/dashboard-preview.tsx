"use client";

import { useEffect, useState } from "react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  Shield,
  AlertTriangle,
  Clock,
  CheckCircle2,
  Circle,
  Globe,
  Users,
  Zap,
} from "lucide-react";

const radarData = [
  { dimension: "Market", value: 82 },
  { dimension: "Team", value: 65 },
  { dimension: "Tech", value: 78 },
  { dimension: "Revenue", value: 71 },
  { dimension: "Timing", value: 88 },
  { dimension: "Moat", value: 55 },
];

const scoreBreakdown = [
  { label: "Market Demand", score: 82, trend: "up", color: "#3B82F6" },
  { label: "Technical Feasibility", score: 78, trend: "up", color: "#06B6D4" },
  { label: "Revenue Potential", score: 71, trend: "up", color: "#10B981" },
  { label: "Competitive Edge", score: 55, trend: "down", color: "#F59E0B" },
];

const competitors = [
  { name: "MailGenius AI", type: "Direct", funding: "$4.2M", threat: "High" },
  { name: "CopyDraft", type: "Direct", funding: "$1.8M", threat: "Medium" },
  { name: "WriterBot Pro", type: "Indirect", funding: "$12M", threat: "Low" },
  { name: "EmailFlow", type: "Adjacent", funding: "Bootstrap", threat: "Low" },
];

const roadmap = [
  {
    phase: "Phase 1",
    label: "Core MVP",
    weeks: "Weeks 1-3",
    status: "complete",
    items: ["Email AI engine", "Chrome extension", "Template library"],
  },
  {
    phase: "Phase 2",
    label: "Growth Features",
    weeks: "Weeks 4-5",
    status: "active",
    items: ["Team collaboration", "Analytics dashboard", "API access"],
  },
  {
    phase: "Phase 3",
    label: "Scale & Monetize",
    weeks: "Week 6",
    status: "upcoming",
    items: ["Freemium tier", "Enterprise plan", "Integrations"],
  },
];

function ScoreCard({ label, score, trend, color }: { label: string; score: number; trend: string; color: string }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const timeout = setTimeout(() => setWidth(score), 300);
    return () => clearTimeout(timeout);
  }, [score]);

  return (
    <div className="glass rounded-xl p-4 transition-all duration-300 hover:border-[#3B82F6]/20">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs text-muted-foreground">{label}</span>
        <div className="flex items-center gap-1">
          {trend === "up" ? (
            <TrendingUp className="h-3 w-3 text-[#10B981]" />
          ) : (
            <TrendingDown className="h-3 w-3 text-[#F59E0B]" />
          )}
          <span className="text-sm font-semibold text-foreground">{score}</span>
        </div>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${width}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}

function RiskBadge() {
  return (
    <div className="glass rounded-xl p-5">
      <div className="mb-4 flex items-center gap-2">
        <Shield className="h-4 w-4 text-[#F59E0B]" />
        <span className="text-sm font-semibold text-foreground">Risk Assessment</span>
      </div>
      <div className="mb-3 inline-flex items-center gap-2 rounded-lg border border-[#F59E0B]/30 bg-[#F59E0B]/10 px-3 py-1.5">
        <AlertTriangle className="h-3.5 w-3.5 text-[#F59E0B]" />
        <span className="text-xs font-medium text-[#F59E0B]">Medium Risk</span>
      </div>
      <div className="flex flex-col gap-2">
        {[
          { label: "Market saturation in B2C segment", severity: "Critical" },
          { label: "LLM API cost volatility", severity: "High" },
          { label: "GDPR compliance for email data", severity: "Medium" },
        ].map((risk) => (
          <div key={risk.label} className="flex items-start gap-2">
            <span
              className={`mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full ${
                risk.severity === "Critical"
                  ? "bg-[#EF4444]"
                  : risk.severity === "High"
                  ? "bg-[#F59E0B]"
                  : "bg-[#06B6D4]"
              }`}
            />
            <span className="text-xs text-muted-foreground">{risk.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CompetitorList() {
  return (
    <div className="glass rounded-xl p-5">
      <div className="mb-4 flex items-center gap-2">
        <Users className="h-4 w-4 text-[#8B5CF6]" />
        <span className="text-sm font-semibold text-foreground">Competitor Map</span>
      </div>
      <div className="flex flex-col gap-2">
        {competitors.map((c) => (
          <div
            key={c.name}
            className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2.5"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#8B5CF6]/10">
                <Globe className="h-3.5 w-3.5 text-[#8B5CF6]" />
              </div>
              <div>
                <p className="text-xs font-medium text-foreground">{c.name}</p>
                <p className="text-[10px] text-muted-foreground">
                  {c.type} &middot; {c.funding}
                </p>
              </div>
            </div>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                c.threat === "High"
                  ? "bg-[#EF4444]/10 text-[#EF4444]"
                  : c.threat === "Medium"
                  ? "bg-[#F59E0B]/10 text-[#F59E0B]"
                  : "bg-[#10B981]/10 text-[#10B981]"
              }`}
            >
              {c.threat}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TimelineRoadmap() {
  return (
    <div className="glass rounded-xl p-5">
      <div className="mb-4 flex items-center gap-2">
        <Clock className="h-4 w-4 text-[#EC4899]" />
        <span className="text-sm font-semibold text-foreground">MVP Roadmap</span>
      </div>
      <div className="flex flex-col gap-4">
        {roadmap.map((phase) => (
          <div key={phase.phase} className="relative flex gap-4">
            {/* Timeline dot */}
            <div className="flex flex-col items-center">
              <div
                className={`flex h-6 w-6 items-center justify-center rounded-full ${
                  phase.status === "complete"
                    ? "bg-[#10B981]/20"
                    : phase.status === "active"
                    ? "bg-[#3B82F6]/20"
                    : "bg-muted"
                }`}
              >
                {phase.status === "complete" ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" />
                ) : phase.status === "active" ? (
                  <Zap className="h-3.5 w-3.5 text-[#3B82F6]" />
                ) : (
                  <Circle className="h-3.5 w-3.5 text-muted-foreground" />
                )}
              </div>
              <div className="h-full w-px bg-border" />
            </div>
            {/* Content */}
            <div className="flex-1 pb-2">
              <div className="mb-1 flex items-center gap-2">
                <span className="text-xs font-semibold text-foreground">{phase.label}</span>
                <span className="text-[10px] text-muted-foreground">{phase.weeks}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {phase.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-border bg-muted/50 px-2 py-0.5 text-[10px] text-muted-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DashboardPreview() {
  return (
    <section id="dashboard" className="relative py-24">
      <div className="pointer-events-none absolute top-0 left-1/2 h-[500px] w-full -translate-x-1/2 bg-[radial-gradient(ellipse,rgba(139,92,246,0.06)_0%,transparent_60%)]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-sm font-medium tracking-wider uppercase text-[#06B6D4]">
            Dashboard Preview
          </p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Your validation report, visualized
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Every analysis generates a comprehensive, interactive dashboard. Explore scores, risks, competitors, and your roadmap in one view.
          </p>
        </div>

        <div className="glass rounded-2xl p-4 sm:p-6" style={{ boxShadow: "0 0 80px rgba(59,130,246,0.06)" }}>
          <div className="mb-6 flex items-center justify-between rounded-xl bg-muted/50 px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-[#10B981]" />
              <span className="text-xs font-medium text-foreground">Analysis: AI SaaS for Email Drafting</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Completed 2m ago</span>
              <span className="rounded-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] px-3 py-1 text-[10px] font-medium text-white">
                Score: 74
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="flex flex-col gap-3 lg:col-span-4">
              {scoreBreakdown.map((item) => (
                <ScoreCard key={item.label} {...item} />
              ))}
            </div>

            <div className="glass flex flex-col items-center justify-center rounded-xl p-5 lg:col-span-4">
              <span className="mb-2 text-xs font-semibold text-foreground">Multi-Dimensional Analysis</span>
              <ResponsiveContainer width="100%" height={250}>
                <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="70%">
                  <PolarGrid stroke="rgba(51,65,85,0.4)" />
                  <PolarAngleAxis
                    dataKey="dimension"
                    tick={{ fill: "#94A3B8", fontSize: 11 }}
                  />
                  <Radar
                    dataKey="value"
                    stroke="#3B82F6"
                    fill="url(#radarFill)"
                    fillOpacity={0.3}
                    strokeWidth={2}
                  />
                  <defs>
                    <linearGradient id="radarFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.6} />
                      <stop offset="100%" stopColor="#8B5CF6" stopOpacity={0.2} />
                    </linearGradient>
                  </defs>
                </RadarChart>
              </ResponsiveContainer>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-4">
              <RiskBadge />
            </div>

            <div className="lg:col-span-6">
              <CompetitorList />
            </div>
            <div className="lg:col-span-6">
              <TimelineRoadmap />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
