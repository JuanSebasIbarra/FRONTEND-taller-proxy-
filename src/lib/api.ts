import axios, { AxiosError } from "axios";
import {
  ApiError,
  GenerateRequest,
  GenerateResponse,
  QuotaStatusResponse,
  UpgradePlanRequest,
  UpgradePlanResponse,
  UsageHistoryEntry
} from "@/lib/types";

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json"
  }
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const status = error.response?.status;
    const data = error.response?.data as Record<string, unknown> | undefined;

    const normalizedError: ApiError = {
      message: "Something went wrong. Please try again.",
      status
    };

    if (!error.response) {
      normalizedError.message = "Could not reach the server. Check your connection.";
      normalizedError.isNetworkError = true;
      return Promise.reject(normalizedError);
    }

    if (status === 429) {
      const retryAfterSeconds = Number(data?.retryAfterSeconds ?? 0);
      normalizedError.message = `Rate limit exceeded. Try again in ${retryAfterSeconds} seconds.`;
      normalizedError.retryAfterSeconds = retryAfterSeconds;
      return Promise.reject(normalizedError);
    }

    if (status === 402) {
      const upgradeUrl = String(data?.upgradeUrl ?? "/upgrade");
      normalizedError.message = "Monthly quota exhausted.";
      normalizedError.upgradeUrl = upgradeUrl;
      return Promise.reject(normalizedError);
    }

    if (typeof data?.error === "string" && data.error.length > 0) {
      normalizedError.message = data.error;
    }

    return Promise.reject(normalizedError);
  }
);

export const api = {
  async generateText(payload: GenerateRequest): Promise<GenerateResponse> {
    const { data } = await apiClient.post<GenerateResponse>("/api/ai/generate", payload);
    return data;
  },

  async getQuotaStatus(userId: string): Promise<QuotaStatusResponse> {
    const { data } = await apiClient.get<QuotaStatusResponse>("/api/quota/status", {
      params: { userId }
    });
    return data;
  },

  async getUsageHistory(userId: string): Promise<UsageHistoryEntry[]> {
    const { data } = await apiClient.get<UsageHistoryEntry[]>("/api/quota/history", {
      params: { userId }
    });
    return data;
  },

  async upgradePlan(payload: UpgradePlanRequest): Promise<UpgradePlanResponse> {
    const { data } = await apiClient.post<UpgradePlanResponse>("/api/quota/upgrade", payload);
    return data;
  }
};
