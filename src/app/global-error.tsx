"use client";

interface GlobalErrorProps {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
}

export default function GlobalError({
  error,
  reset,
}: GlobalErrorProps) {
  return (
    <html lang="uk">
      <body className="flex min-h-screen items-center justify-center bg-[#fffdf8] px-5">
        <main className="max-w-xl text-center">
          <span className="text-8xl">⚠️</span>

          <h1 className="mt-8 text-4xl font-bold text-emerald-950">
            Application Error
          </h1>

          <p className="mt-5 leading-8 text-stone-600">
            Something went wrong while loading the application.
            Please try again.
          </p>

          <button
            type="button"
            onClick={reset}
            className="mt-8 rounded-full bg-emerald-900 px-8 py-4 font-semibold text-white hover:bg-emerald-800"
          >
            Try Again
          </button>
        </main>
      </body>
    </html>
  );
}