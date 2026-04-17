"use client";

import { useState } from "react";
import { UsageChart } from "@/components/UsageChart";

export default function HistoryPage() {
  const [userId, setUserId] = useState("demo-user-01");

  return <UsageChart userId={userId} onUserIdChange={setUserId} />;
}
