"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { UsageHistoryEntry } from "@/lib/types";

export function useUsageHistory(userId: string) {
  return useQuery<UsageHistoryEntry[], Error>({
    queryKey: ["usage-history", userId],
    queryFn: () => api.getUsageHistory(userId),
    enabled: Boolean(userId),
    staleTime: 60_000
  });
}
