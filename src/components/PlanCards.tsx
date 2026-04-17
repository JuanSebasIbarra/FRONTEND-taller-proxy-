"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { ApiError, Plan } from "@/lib/types";

interface PlanCardsProps {
  userId: string;
  currentPlan: Plan;
}

const PLAN_CONFIG = [
  {
    key: "FREE",
    title: "FREE",
    requestRate: "10 req/min",
    monthlyTokens: "50,000 tokens/month",
    highlight: "bg-slate-100 border-slate-300"
  },
  {
    key: "PRO",
    title: "PRO",
    requestRate: "60 req/min",
    monthlyTokens: "500,000 tokens/month",
    highlight: "bg-blue-50 border-blue-300"
  },
  {
    key: "ENTERPRISE",
    title: "ENTERPRISE",
    requestRate: "Unlimited req/min",
    monthlyTokens: "Unlimited tokens/month",
    highlight: "bg-amber-50 border-amber-300"
  }
] as const;

export function PlanCards({ userId, currentPlan }: PlanCardsProps) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const upgradeMutation = useMutation({
    mutationFn: () => api.upgradePlan({ userId, targetPlan: "PRO" }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["quota-status", userId] });
      window.setTimeout(() => {
        router.push("/quota");
      }, 1200);
    }
  });

  const apiError = upgradeMutation.error as ApiError | null;

  return (
    <section className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
      <div>
        <p className="text-sm uppercase tracking-[0.18em] text-slate-500">Plans</p>
        <h1 className="mt-1 text-3xl font-semibold text-slate-900">Plan Upgrade</h1>
        <p className="mt-2 text-sm text-slate-600">Current plan: {currentPlan}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {PLAN_CONFIG.map((plan) => (
          <article key={plan.key} className={`rounded-2xl border p-5 ${plan.highlight}`}>
            <h2 className="text-lg font-semibold text-slate-900">{plan.title}</h2>
            <p className="mt-3 text-sm text-slate-700">{plan.requestRate}</p>
            <p className="mt-1 text-sm text-slate-700">{plan.monthlyTokens}</p>
          </article>
        ))}
      </div>

      {currentPlan === "FREE" ? (
        <button
          type="button"
          onClick={() => upgradeMutation.mutate()}
          disabled={!userId.trim() || upgradeMutation.isPending}
          className="inline-flex rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {upgradeMutation.isPending ? "Upgrading..." : "Upgrade to PRO"}
        </button>
      ) : (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800">
          Your account is already on {currentPlan}.
        </div>
      )}

      {upgradeMutation.isSuccess ? (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-emerald-800">
          Plan upgraded successfully. Redirecting to quota dashboard...
        </div>
      ) : null}

      {upgradeMutation.isError ? (
        <div className="rounded-xl border border-red-300 bg-red-50 p-4 text-red-800">
          {apiError?.message || "Something went wrong. Please try again."}
        </div>
      ) : null}
    </section>
  );
}
