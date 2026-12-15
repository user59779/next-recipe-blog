import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-5 py-20">
      <div className="max-w-xl text-center">
        <span className="text-8xl">🍽️</span>

        <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-orange-600">
          Error 404
        </p>

        <h1 className="mt-4 text-5xl font-bold text-emerald-950">
          Page not found
        </h1>

        <p className="mt-6 leading-8 text-stone-600">
          Sorry, the page you are looking for does not exist
          or may have been moved.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="rounded-full bg-emerald-900 px-7 py-3 font-semibold text-white transition-colors hover:bg-emerald-800"
          >
            Go Home
          </Link>

          <Link
            href="/recipes"
            className="rounded-full border border-stone-300 px-7 py-3 font-semibold text-stone-700 transition-colors hover:bg-stone-100"
          >
            Explore Recipes
          </Link>
        </div>
      </div>
    </main>
  );
}