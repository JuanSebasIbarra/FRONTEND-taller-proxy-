"use client";

interface RateLimitBannerProps {
  secondsRemaining: number;
}

export function RateLimitBanner({ secondsRemaining }: RateLimitBannerProps) {
  return (
    <div className="rounded-xl border border-red-300 bg-red-50 p-4 text-red-800">
      <p className="font-semibold">Rate limit exceeded. Try again in {secondsRemaining} seconds.</p>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-red-200">
        <div
          className="h-full rounded-full bg-red-500 transition-all"
          style={{ width: `${Math.max(6, (secondsRemaining / 60) * 100)}%` }}
        />
      </div>
    </div>
  );
}
