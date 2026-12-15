"use client";

import { useEffect } from "react";

interface ErrorPageProps {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
}

export default function ErrorPage({
  error,
  reset,
}: ErrorPageProps) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-5 py-20">
      <div className="max-w-xl text-center">
        <span className="text-8xl">😕</span>

        <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-orange-600">
          Something went wrong
        </p>

        <h1 className="mt-4 text-4xl font-bold text-emerald-950">
          An unexpected error occurred
        </h1>

        <p className="mt-5 leading-8 text-stone-600">
          Something went wrong while loading this page.
          Please try again.
        </p>

        {error.digest && (
          <p className="mt-4 text-xs text-stone-400">
            Error reference: {error.digest}
          </p>
        )}

        <button
          type="button"
          onClick={reset}
          className="mt-8 rounded-full bg-emerald-900 px-8 py-4 font-semibold text-white transition-colors hover:bg-emerald-800"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}