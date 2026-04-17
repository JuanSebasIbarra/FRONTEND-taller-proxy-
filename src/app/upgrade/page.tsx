"use client";

import { useState } from "react";
import { PlanCards } from "@/components/PlanCards";
import { UserSelector } from "@/components/UserSelector";
import { useQuotaStatus } from "@/hooks/useQuotaStatus";

export default function UpgradePage() {
  const [userId, setUserId] = useState("demo-user-01");
  const { data, isLoading, isError, error } = useQuotaStatus(userId);

  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
        <UserSelector userId={userId} onUserIdChange={setUserId} />
      </section>

      {isLoading ? <p className="rounded-xl bg-white p-4">Loading current plan...</p> : null}

      {isError ? (
        <p className="rounded-xl border border-red-300 bg-red-50 p-4 text-red-800">
          {error.message || "Something went wrong. Please try again."}
        </p>
      ) : null}

      {data ? <PlanCards userId={userId} currentPlan={data.plan} /> : null}
    </div>
  );
}
