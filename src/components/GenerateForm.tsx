"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useGenerate } from "@/hooks/useGenerate";
import { ApiError, GenerateResponse } from "@/lib/types";
import { RateLimitBanner } from "@/components/RateLimitBanner";
import { UserSelector } from "@/components/UserSelector";

export function GenerateForm() {
  const [userId, setUserId] = useState("demo-user-01");
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState<GenerateResponse | null>(null);
  const [secondsRemaining, setSecondsRemaining] = useState(0);

  const mutation = useGenerate();
  const apiError = mutation.error as ApiError | null;

  useEffect(() => {
    if (!apiError?.retryAfterSeconds) {
      setSecondsRemaining(0);
      return;
    }

    setSecondsRemaining(apiError.retryAfterSeconds);
  }, [apiError?.retryAfterSeconds]);

  useEffect(() => {
    if (!secondsRemaining) {
      return;
    }

    const timer = window.setInterval(() => {
      setSecondsRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [secondsRemaining]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    mutation.mutate(
      { userId, prompt },
      {
        onSuccess: (data) => {
          setResult(data);
        }
      }
    );
  };

  const isRateLimit = apiError?.status === 429;
  const isQuotaExhausted = apiError?.status === 402;

  return (
    <section className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
      <div>
        <p className="text-sm uppercase tracking-[0.18em] text-slate-500">AI Text Generation</p>
        <h1 className="mt-1 text-3xl font-semibold text-slate-900">Text Generator</h1>
        <p className="mt-2 text-sm text-slate-600">Generate text and monitor quota behavior in real time.</p>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <UserSelector userId={userId} onUserIdChange={setUserId} />

        <div className="space-y-2">
          <label htmlFor="prompt" className="block text-sm font-medium text-slate-700">
            Prompt
          </label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            rows={6}
            required
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm outline-none transition focus:border-accentBlue focus:ring-2 focus:ring-blue-200"
            placeholder="Describe the text you want to generate..."
          />
        </div>

        <button
          type="submit"
          disabled={mutation.isPending || !prompt.trim() || !userId.trim()}
          className="inline-flex items-center rounded-xl bg-slateInk px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-900 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {mutation.isPending ? "Generating..." : "Generate"}
        </button>
      </form>

      {isRateLimit && secondsRemaining > 0 ? <RateLimitBanner secondsRemaining={secondsRemaining} /> : null}

      {isQuotaExhausted ? (
        <div className="rounded-xl border border-orange-300 bg-orange-50 p-4 text-orange-900">
          <p className="font-semibold">Monthly quota exhausted.</p>
          <Link
            href="/upgrade"
            className="mt-3 inline-flex rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700"
          >
            Upgrade Plan
          </Link>
        </div>
      ) : null}

      {mutation.isError && !isRateLimit && !isQuotaExhausted ? (
        <div className="rounded-xl border border-red-300 bg-red-50 p-4 text-red-800">
          {apiError?.message || "Something went wrong. Please try again."}
        </div>
      ) : null}

      {result ? (
        <article className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <h2 className="text-xl font-semibold text-slate-900">Generated Result</h2>
          <p className="whitespace-pre-wrap text-slate-700">{result.text}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="text-xs uppercase tracking-wide text-slate-500">Tokens Used</p>
              <p className="text-lg font-semibold text-slate-900">{result.tokensUsed}</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="text-xs uppercase tracking-wide text-slate-500">Processing Time</p>
              <p className="text-lg font-semibold text-slate-900">{result.processingTimeMs} ms</p>
            </div>
          </div>
        </article>
      ) : null}
    </section>
  );
}
