export default function RecipesLoading() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16">
      <header className="mb-12 text-center">
        <div className="mx-auto h-4 w-40 animate-pulse rounded bg-stone-200" />

        <div className="mx-auto mt-5 h-12 max-w-md animate-pulse rounded bg-stone-200" />

        <div className="mx-auto mt-5 h-5 max-w-xl animate-pulse rounded bg-stone-100" />
      </header>

      {/* Filters skeleton */}
      <div className="mb-10 grid gap-5 rounded-2xl border border-stone-200 bg-white p-5 md:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-12 animate-pulse rounded-lg bg-stone-100"
          />
        ))}
      </div>

      {/* Recipe cards skeleton */}
      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl border border-stone-200"
          >
            <div className="aspect-[4/3] animate-pulse bg-stone-200" />

            <div className="space-y-4 p-5">
              <div className="h-4 w-24 animate-pulse rounded bg-stone-100" />

              <div className="h-6 w-3/4 animate-pulse rounded bg-stone-200" />

              <div className="h-4 w-full animate-pulse rounded bg-stone-100" />

              <div className="h-4 w-1/2 animate-pulse rounded bg-stone-100" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}