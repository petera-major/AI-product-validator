"use client";

import { Gauge, Crosshair, ShieldCheck, Coins, Map } from "lucide-react";

const features = [
  {
    icon: Gauge,
    title: "Structured Scoring Engine",
    description:
      "A weighted, multi-dimensional scoring model that evaluates your idea across market demand, competition density, technical feasibility, and revenue potential.",
    color: "#3B82F6",
    tag: "Core Engine",
  },
  {
    icon: Crosshair,
    title: "AI-Driven Competitive Mapping",
    description:
      "Automatically discover and profile direct competitors, indirect alternatives, and adjacent players using real-time market intelligence.",
    color: "#8B5CF6",
    tag: "Intelligence",
  },
  {
    icon: ShieldCheck,
    title: "Risk Intelligence System",
    description:
      "Proactive identification of technical, regulatory, market, and execution risks — ranked by severity with mitigation recommendations.",
    color: "#F59E0B",
    tag: "Risk",
  },
  {
    icon: Coins,
    title: "Monetization Modeling",
    description:
      "AI-generated revenue strategies with pricing benchmarks, unit economics estimates, and go-to-market alignment for your specific vertical.",
    color: "#10B981",
    tag: "Revenue",
  },
  {
    icon: Map,
    title: "Actionable MVP Roadmap",
    description:
      "A prioritized, timeline-aware feature roadmap for your minimum viable product — broken into phases with effort estimates and dependency mapping.",
    color: "#EC4899",
    tag: "Execution",
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-24">
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.06)_0%,transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-sm font-medium tracking-wider uppercase text-[#8B5CF6]">
            Platform Features
          </p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Every dimension of your idea, analyzed
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            LaunchLens goes beyond surface-level validation. Each feature is purpose-built for founders and investors who need data-driven confidence.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className={`glass glass-hover group rounded-2xl p-8 transition-all duration-300 ${
                i >= 3 ? "md:col-span-1 lg:col-span-1" : ""
              } ${i === 3 ? "lg:col-start-1" : ""} ${i === 4 ? "lg:col-start-2" : ""}`}
            >
              <div className="mb-5 flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-lg"
                  style={{ backgroundColor: `${feature.color}15` }}
                >
                  <feature.icon className="h-5 w-5" style={{ color: feature.color }} />
                </div>
                <span
                  className="rounded-full border px-2.5 py-0.5 text-[10px] font-medium"
                  style={{
                    color: feature.color,
                    borderColor: `${feature.color}30`,
                    backgroundColor: `${feature.color}08`,
                  }}
                >
                  {feature.tag}
                </span>
              </div>
              <h3 className="mb-3 text-lg font-semibold text-foreground">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
