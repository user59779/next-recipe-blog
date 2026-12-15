import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      {/* Hero section */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
        <div>
          <span className="inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-700">
            ✨ Cooking made simple
          </span>

          <h1 className="mt-7 text-5xl font-bold leading-tight tracking-tight text-emerald-950 md:text-6xl">
            Discover recipes
            <br />
            <span className="text-orange-500">you will love.</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-stone-600">
            Explore delicious recipes, discover new flavors and
            find inspiration for your everyday cooking.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/recipes"
              className="rounded-full bg-emerald-900 px-8 py-4 font-semibold text-white transition-colors hover:bg-emerald-800"
            >
              Explore Recipes →
            </Link>

            <Link
              href="/categories"
              className="rounded-full border border-stone-300 px-8 py-4 font-semibold text-stone-700 transition-colors hover:bg-stone-100"
            >
              Browse Categories
            </Link>
          </div>

          <div className="mt-12 flex gap-10">
            <div>
              <p className="text-3xl font-bold text-emerald-950">100+</p>
              <p className="mt-1 text-sm text-stone-500">Recipes</p>
            </div>

            <div>
              <p className="text-3xl font-bold text-emerald-950">20+</p>
              <p className="mt-1 text-sm text-stone-500">Categories</p>
            </div>

            <div>
              <p className="text-3xl font-bold text-emerald-950">Easy</p>
              <p className="mt-1 text-sm text-stone-500">Cooking</p>
            </div>
          </div>
        </div>

        <div className="flex min-h-80 items-center justify-center rounded-[2rem] bg-orange-100 p-8 md:min-h-[480px]">
          <div className="text-center">
            <span className="text-9xl">🍝</span>

            <p className="mt-6 text-xl font-semibold text-emerald-950">
              Good food, good mood.
            </p>

            <p className="mt-2 text-sm text-stone-600">
              Made with love and fresh ingredients.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction section */}
      <section className="bg-[#f5f3eb]">
        <div className="mx-auto max-w-7xl px-5 py-20 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-orange-600">
            Welcome to Tasty Journal
          </span>

          <h2 className="mt-4 text-3xl font-bold text-emerald-950 md:text-4xl">
            Find your next favorite meal
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-stone-600">
            From quick weekday dinners to delicious weekend treats,
            discover recipes that make cooking enjoyable.
          </p>

          <Link
            href="/recipes"
            className="mt-8 inline-block font-semibold text-emerald-900 hover:text-orange-600"
          >
            Discover all recipes →
          </Link>
        </div>
      </section>
    </div>
  );
}