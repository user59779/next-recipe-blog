import Link from "next/link";

export default function RecipeNotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-3xl items-center justify-center px-5 py-20">
      <div className="text-center">
        <span className="text-8xl">🍳</span>

        <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-orange-600">
          Recipe not found
        </p>

        <h1 className="mt-4 text-4xl font-bold text-emerald-950">
          We couldn&apos;t find this recipe
        </h1>

        <p className="mt-5 leading-8 text-stone-600">
          The recipe may have been removed or the address
          may be incorrect.
        </p>

        <Link
          href="/recipes"
          className="mt-8 inline-block rounded-full bg-emerald-900 px-8 py-4 font-semibold text-white transition-colors hover:bg-emerald-800"
        >
          Browse All Recipes
        </Link>
      </div>
    </div>
  );
}