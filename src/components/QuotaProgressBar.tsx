interface QuotaProgressBarProps {
  tokensUsed: number;
  tokensRemaining: number;
}

export function QuotaProgressBar({ tokensUsed, tokensRemaining }: QuotaProgressBarProps) {
  const total = tokensUsed + tokensRemaining;
  const usedPct = total > 0 ? (tokensUsed / total) * 100 : 0;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm text-slate-600">
        <span>Monthly token usage</span>
        <span>{usedPct.toFixed(1)}%</span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-600"
          style={{ width: `${Math.min(100, Math.max(0, usedPct))}%` }}
        />
      </div>
    </div>
  );
}
