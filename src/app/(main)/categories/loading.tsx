export default function CategoriesLoading() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16">
      <header className="mb-12 text-center">
        <div className="mx-auto h-4 w-40 animate-pulse rounded bg-stone-200" />

        <div className="mx-auto mt-5 h-12 max-w-md animate-pulse rounded bg-stone-200" />

        <div className="mx-auto mt-5 h-5 max-w-xl animate-pulse rounded bg-stone-100" />
      </header>

      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="rounded-2xl border border-stone-200 bg-white p-8"
          >
            <div className="h-32 animate-pulse rounded-xl bg-stone-100" />

            <div className="mx-auto mt-6 h-7 w-40 animate-pulse rounded bg-stone-200" />

            <div className="mt-4 h-4 animate-pulse rounded bg-stone-100" />

            <div className="mx-auto mt-5 h-4 w-24 animate-pulse rounded bg-stone-100" />
          </div>
        ))}
      </div>
    </div>
  );
}