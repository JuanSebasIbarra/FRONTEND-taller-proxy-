"use client";

import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { QuotaStatusResponse } from "@/lib/types";

export function useQuotaStatus(userId: string) {
  return useQuery<QuotaStatusResponse, Error>({
    queryKey: ["quota-status", userId],
    queryFn: () => api.getQuotaStatus(userId),
    enabled: Boolean(userId),
    staleTime: 30_000
  });
}
