"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowLeft, Loader2, AlertCircle, Sparkles, Users, Globe, Tag, Lightbulb, Building2 } from "lucide-react";

const BUSINESS_TYPES = ["B2B", "B2C", "B2B2C"] as const;

interface FormData {
  idea: string;
  target_users: string;
  business_type: string;
  region: string;
  category: string;
  unique_edge: string;
}

export function ValidateForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<FormData>({
    idea: "",
    target_users: "",
    business_type: "B2B",
    region: "",
    category: "",
    unique_edge: "",
  });

  function update(field: keyof FormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (error) setError(null);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const payload = {
      ...form,
      region: form.region.trim() || "Global",
    };

    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

      const res = await fetch(`${API_URL}/validate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(
          body?.detail || `Validation failed with status ${res.status}`
        );
      }

      const data = await res.json();
      sessionStorage.setItem("launchlens_result", JSON.stringify(data));
      router.push("/dashboard");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {/* Error banner */}
      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-[#EF4444]/30 bg-[#EF4444]/5 px-4 py-3 backdrop-blur-sm">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]" />
          <div>
            <p className="text-sm font-medium text-[#EF4444]">
              Validation failed
            </p>
            <p className="mt-0.5 text-xs text-[#EF4444]/70">{error}</p>
          </div>
        </div>
      )}

      <fieldset disabled={loading} className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="idea"
            className="flex items-center gap-2 text-sm font-medium text-foreground"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#3B82F6]" />
            Describe your idea
            <span className="text-[#EF4444]">*</span>
          </label>
          <textarea
            id="idea"
            required
            rows={4}
            value={form.idea}
            onChange={(e) => update("idea", e.target.value)}
            placeholder="e.g. An AI-powered email assistant that drafts context-aware replies for busy founders..."
            className="w-full resize-none rounded-xl border border-border bg-[#0F172A]/80 px-4 py-3 text-sm text-foreground placeholder-muted-foreground/50 transition-all focus:border-[#3B82F6]/50 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/20"
          />
          <p className="text-xs text-muted-foreground/60">
            Be specific about the problem you solve and for whom.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="target_users"
            className="flex items-center gap-2 text-sm font-medium text-foreground"
          >
            <Users className="h-3.5 w-3.5 text-[#8B5CF6]" />
            Target users
            <span className="text-[#EF4444]">*</span>
          </label>
          <input
            id="target_users"
            required
            type="text"
            value={form.target_users}
            onChange={(e) => update("target_users", e.target.value)}
            placeholder="e.g. Startup founders, solopreneurs, small business owners"
            className="w-full rounded-xl border border-border bg-[#0F172A]/80 px-4 py-3 text-sm text-foreground placeholder-muted-foreground/50 transition-all focus:border-[#3B82F6]/50 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/20"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="business_type"
            className="flex items-center gap-2 text-sm font-medium text-foreground"
          >
            <Building2 className="h-3.5 w-3.5 text-[#06B6D4]" />
            Business type
          </label>
          <div className="flex gap-2">
            {BUSINESS_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => update("business_type", type)}
                className={`flex-1 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all ${
                  form.business_type === type
                    ? "border-[#3B82F6]/50 bg-[#3B82F6]/10 text-[#3B82F6] shadow-[0_0_15px_rgba(59,130,246,0.1)]"
                    : "border-border bg-[#0F172A]/60 text-muted-foreground hover:border-border/80 hover:text-foreground"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="region"
              className="flex items-center gap-2 text-sm font-medium text-foreground"
            >
              <Globe className="h-3.5 w-3.5 text-[#10B981]" />
              Region
            </label>
            <input
              id="region"
              type="text"
              value={form.region}
              onChange={(e) => update("region", e.target.value)}
              placeholder="Global"
              className="w-full rounded-xl border border-border bg-[#0F172A]/80 px-4 py-3 text-sm text-foreground placeholder-muted-foreground/50 transition-all focus:border-[#3B82F6]/50 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/20"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="category"
              className="flex items-center gap-2 text-sm font-medium text-foreground"
            >
              <Tag className="h-3.5 w-3.5 text-[#F59E0B]" />
              Category
            </label>
            <input
              id="category"
              type="text"
              value={form.category}
              onChange={(e) => update("category", e.target.value)}
              placeholder="e.g. Productivity"
              className="w-full rounded-xl border border-border bg-[#0F172A]/80 px-4 py-3 text-sm text-foreground placeholder-muted-foreground/50 transition-all focus:border-[#3B82F6]/50 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/20"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="unique_edge"
              className="flex items-center gap-2 text-sm font-medium text-foreground"
            >
              <Lightbulb className="h-3.5 w-3.5 text-[#EC4899]" />
              Unique edge
            </label>
            <input
              id="unique_edge"
              type="text"
              value={form.unique_edge}
              onChange={(e) => update("unique_edge", e.target.value)}
              placeholder="e.g. Patent-pending NLP"
              className="w-full rounded-xl border border-border bg-[#0F172A]/80 px-4 py-3 text-sm text-foreground placeholder-muted-foreground/50 transition-all focus:border-[#3B82F6]/50 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/20"
            />
          </div>
        </div>
      </fieldset>

      <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="flex flex-col-reverse items-center justify-between gap-3 sm:flex-row">
        <a
          href="/"
          className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </a>

        <button
          type="submit"
          disabled={loading || !form.idea.trim() || !form.target_users.trim()}
          className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] px-8 py-3 text-sm font-medium text-white transition-all hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Analyzing demand, competition, and risks...</span>
            </>
          ) : (
            <>
              <span>Validate Idea</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}

          {/* Hover shimmer */}
          <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
        </button>
      </div>
    </form>
  );
}
