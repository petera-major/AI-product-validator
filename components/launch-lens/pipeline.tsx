"use client";

import { Brain, BarChart3, Users, ShieldAlert, DollarSign, Rocket, ChevronRight } from "lucide-react";

const stages = [
  {
    icon: Brain,
    label: "Idea Parser",
    description: "Structures your raw idea into analyzable components",
    color: "#3B82F6",
  },
  {
    icon: BarChart3,
    label: "Demand Analyzer",
    description: "Maps market size, trends, and growth potential",
    color: "#06B6D4",
  },
  {
    icon: Users,
    label: "Competitor Extractor",
    description: "Identifies direct and indirect competitors",
    color: "#8B5CF6",
  },
  {
    icon: ShieldAlert,
    label: "Risk Engine",
    description: "Evaluates technical, market, and execution risks",
    color: "#F59E0B",
  },
  {
    icon: DollarSign,
    label: "Revenue Model",
    description: "Recommends monetization strategies and pricing",
    color: "#10B981",
  },
  {
    icon: Rocket,
    label: "MVP Builder",
    description: "Generates a prioritized MVP feature roadmap",
    color: "#EC4899",
  },
];

export function Pipeline() {
  return (
    <section id="pipeline" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-sm font-medium tracking-wider uppercase text-[#3B82F6]">
            How It Works
          </p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            A 6-stage AI pipeline for idea validation
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Your idea flows through six specialized AI engines. Each stage produces structured, actionable intelligence.
          </p>
        </div>

        <div className="relative">
          <div className="absolute top-1/2 left-0 right-0 hidden -translate-y-1/2 lg:block">
            <div className="mx-16 h-px bg-gradient-to-r from-[#3B82F6]/40 via-[#8B5CF6]/40 to-[#EC4899]/40" />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {stages.map((stage, i) => (
              <div key={stage.label} className="group relative">
                <div className="glass glass-hover flex h-full flex-col items-center rounded-xl p-6 text-center transition-all duration-300">
                  <div
                    className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300 group-hover:shadow-[0_0_20px_var(--glow)]"
                    style={{
                      backgroundColor: `${stage.color}15`,
                      "--glow": `${stage.color}40`,
                    } as any}
                  >
                    <stage.icon className="h-5 w-5" style={{ color: stage.color }} />
                  </div>
                  <div className="mb-1 flex items-center gap-1.5">
                    <span className="text-xs font-mono text-muted-foreground">{"0" + (i + 1)}</span>
                  </div>
                  <h3 className="mb-2 text-sm font-semibold text-foreground">{stage.label}</h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">{stage.description}</p>
                </div>

                {i < stages.length - 1 && (
                  <div className="flex justify-center py-2 text-muted-foreground/30 lg:hidden">
                    <ChevronRight className="h-4 w-4 rotate-90" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
