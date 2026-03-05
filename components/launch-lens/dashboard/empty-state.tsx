"use client";

import Link from "next/link";
import { Lightbulb, ArrowRight } from "lucide-react";

export function EmptyState() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-border/50 bg-[#0F172A]/80">
        <Lightbulb className="h-9 w-9 text-muted-foreground/50" />
      </div>

      <h2 className="mb-2 text-2xl font-bold tracking-tight text-foreground">
        No validation results yet
      </h2>
      <p className="mb-8 max-w-sm text-sm leading-relaxed text-muted-foreground">
        Submit your startup idea through the validation pipeline to generate a
        comprehensive analysis report here.
      </p>

      <Link
        href="/validate"
        className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] px-6 py-3 text-sm font-medium text-white transition-all hover:shadow-[0_0_30px_rgba(59,130,246,0.4)]"
      >
        Validate an Idea
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </div>
  );
}
