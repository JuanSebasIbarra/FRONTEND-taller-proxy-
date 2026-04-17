export type Plan = "FREE" | "PRO" | "ENTERPRISE";

export interface GenerateRequest {
  userId: string;
  prompt: string;
}

export interface GenerateResponse {
  text: string;
  tokensUsed: number;
  processingTimeMs: number;
}

export interface RateLimitErrorResponse {
  error: string;
  retryAfterSeconds: number;
}

export interface QuotaExhaustedErrorResponse {
  error: string;
  upgradeUrl: string;
}

export interface QuotaStatusResponse {
  plan: Plan;
  tokensUsed: number;
  tokensRemaining: number;
  resetDate: string;
  requestsThisMinute: number;
  requestLimitPerMinute: number;
}

export interface UsageHistoryEntry {
  date: string;
  tokensUsed: number;
  requestCount: number;
}

export interface UpgradePlanRequest {
  userId: string;
  targetPlan: "PRO";
}

export interface UpgradePlanResponse {
  plan: Plan;
  message: string;
}

export interface ApiError {
  message: string;
  status?: number;
  retryAfterSeconds?: number;
  upgradeUrl?: string;
  isNetworkError?: boolean;
}
