"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function CTA() {
  const [email, setEmail] = useState("");
  const router = useRouter();

  const handleSubmit = () => {
    if (email) {
      localStorage.setItem("launchlens_email", email);
    }
    router.push("/validate");
  };

  return (
    <section id="cta" className="relative py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.08)_0%,transparent_60%)]" />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <div
          className="glass rounded-3xl p-12 sm:p-16"
          style={{
            boxShadow:
              "0 0 80px rgba(59,130,246,0.08), 0 0 160px rgba(139,92,246,0.04)",
          }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#3B82F6]/20 bg-[#3B82F6]/10 px-4 py-1.5 text-xs font-medium text-[#3B82F6]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3B82F6] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#3B82F6]" />
            </span>
            Early Access — Limited Spots
          </div>

          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Stop guessing.
            <br />
            <span className="bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent">
              Start validating.
            </span>
          </h2>

          <p className="mx-auto mb-8 max-w-md text-muted-foreground leading-relaxed">
            Join 2,400+ founders using LaunchLens to validate ideas with structured AI intelligence before writing a single line of code.
          </p>

          <div className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row">
          <input
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 rounded-xl border border-border bg-muted/50 px-4 py-3 text-sm"
          />
          <button
            type="button"
            onClick={handleSubmit}
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] px-6 py-3 text-sm font-medium text-white"
          >
            Get Early Access
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

          <p className="mt-4 text-xs text-muted-foreground">
            No credit card required. Free validation reports during beta.
          </p>
        </div>
      </div>
    </section>
  );
}