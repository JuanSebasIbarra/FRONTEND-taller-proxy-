"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useUsageHistory } from "@/hooks/useUsageHistory";
import { UserSelector } from "@/components/UserSelector";

interface UsageChartProps {
  userId: string;
  onUserIdChange: (value: string) => void;
}

function formatDateLabel(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric"
  }).format(new Date(date));
}

export function UsageChart({ userId, onUserIdChange }: UsageChartProps) {
  const { data, isLoading, isError, error } = useUsageHistory(userId);

  return (
    <section className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
      <div>
        <p className="text-sm uppercase tracking-[0.18em] text-slate-500">Analytics</p>
        <h1 className="mt-1 text-3xl font-semibold text-slate-900">Usage History</h1>
      </div>

      <UserSelector userId={userId} onUserIdChange={onUserIdChange} />

      {isLoading ? <p className="text-slate-600">Loading usage history...</p> : null}

      {isError ? (
        <div className="rounded-xl border border-red-300 bg-red-50 p-4 text-red-800">
          {error.message || "Something went wrong. Please try again."}
        </div>
      ) : null}

      {!isLoading && !isError && data && data.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-slate-600">
          No usage history available for the last 7 days.
        </div>
      ) : null}

      {!isLoading && !isError && data && data.length > 0 ? (
        <>
          <div className="h-[320px] w-full rounded-2xl border border-slate-200 bg-slate-50 p-3">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                <XAxis
                  dataKey="date"
                  tickFormatter={formatDateLabel}
                  tick={{ fontSize: 12 }}
                  stroke="#64748b"
                />
                <YAxis yAxisId="left" tick={{ fontSize: 12 }} stroke="#64748b" />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} stroke="#64748b" />
                <Tooltip
                  formatter={(value: number, name: string) => [value.toLocaleString(), name]}
                  labelFormatter={(value: string) => formatDateLabel(value)}
                />
                <Bar yAxisId="left" dataKey="tokensUsed" fill="#2563eb" name="Tokens Used" radius={[6, 6, 0, 0]} />
                <Bar yAxisId="right" dataKey="requestCount" fill="#0f766e" name="Request Count" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-slate-100">
                <tr>
                  <th className="px-4 py-3 font-semibold text-slate-700">Date</th>
                  <th className="px-4 py-3 font-semibold text-slate-700">Tokens Used</th>
                  <th className="px-4 py-3 font-semibold text-slate-700">Requests</th>
                </tr>
              </thead>
              <tbody>
                {data.map((entry) => (
                  <tr key={entry.date} className="border-t border-slate-200 bg-white">
                    <td className="px-4 py-3 text-slate-700">{formatDateLabel(entry.date)}</td>
                    <td className="px-4 py-3 text-slate-700">{entry.tokensUsed.toLocaleString()}</td>
                    <td className="px-4 py-3 text-slate-700">{entry.requestCount.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : null}
    </section>
  );
}
