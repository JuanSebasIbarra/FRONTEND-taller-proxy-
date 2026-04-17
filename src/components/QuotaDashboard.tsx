"use client";

import Link from "next/link";
import { useQuotaStatus } from "@/hooks/useQuotaStatus";
import { Plan } from "@/lib/types";
import { QuotaProgressBar } from "@/components/QuotaProgressBar";

interface QuotaDashboardProps {
  userId: string;
}

function planStyles(plan: Plan) {
  if (plan === "PRO") {
    return "bg-blue-100 text-blue-800 border-blue-300";
  }

  if (plan === "ENTERPRISE") {
    return "bg-amber-100 text-amber-800 border-amber-300";
  }

  return "bg-slate-200 text-slate-700 border-slate-300";
}

function formatDate(isoDate: string) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "full",
    timeStyle: "short"
  }).format(new Date(isoDate));
}

export function QuotaDashboard({ userId }: QuotaDashboardProps) {
  const { data, isLoading, isError, error } = useQuotaStatus(userId);

  if (isLoading) {
    return <div className="rounded-2xl border border-slate-200 bg-white p-6">Loading quota status...</div>;
  }

  if (isError) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
        {error.message || "Something went wrong. Please try again."}
      </div>
    );
  }

  if (!data) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-600">
        No quota data available.
      </div>
    );
  }

  return (
    <section className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-slate-500">Current Plan</p>
          <h2 className="mt-1 text-2xl font-semibold text-slate-900">Quota Dashboard</h2>
        </div>
        <span className={`rounded-full border px-4 py-1 text-sm font-semibold ${planStyles(data.plan)}`}>
          {data.plan}
        </span>
      </div>

      <QuotaProgressBar tokensUsed={data.tokensUsed} tokensRemaining={data.tokensRemaining} />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Tokens Used</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900">{data.tokensUsed.toLocaleString()}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Tokens Remaining</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900">
            {data.tokensRemaining.toLocaleString()}
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 p-4">
        <p className="text-sm text-slate-500">Monthly Cycle Reset</p>
        <p className="mt-1 font-medium text-slate-800">{formatDate(data.resetDate)}</p>
      </div>

      <div className="rounded-xl border border-slate-200 p-4">
        <p className="text-sm text-slate-500">Requests This Minute</p>
        <p className="mt-1 text-lg font-semibold text-slate-800">
          {data.requestsThisMinute} / {data.requestLimitPerMinute}
        </p>
      </div>

      {data.plan === "FREE" ? (
        <Link
          href="/upgrade"
          className="inline-flex rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Upgrade to PRO
        </Link>
      ) : null}
    </section>
  );
}
