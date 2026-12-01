"use client";

import React from "react";

export default function ErrorBoundary({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#05070D] px-4 text-center text-slate-100">
      <h2 className="text-2xl font-bold text-white">
        Re-establishing View
      </h2>
      <p className="mt-2 max-w-md text-sm text-slate-400">
        A transient rendering interruption occurred. Click below to restore the
        experience.
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-6 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-5 py-2.5 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-500/25"
      >
        Restore Page
      </button>
    </div>
  );
}
