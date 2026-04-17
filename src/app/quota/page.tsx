"use client";

import { useState } from "react";
import { QuotaDashboard } from "@/components/QuotaDashboard";
import { UserSelector } from "@/components/UserSelector";

export default function QuotaPage() {
  const [userId, setUserId] = useState("demo-user-01");

  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
        <UserSelector userId={userId} onUserIdChange={setUserId} />
      </section>
      <QuotaDashboard userId={userId} />
    </div>
  );
}
