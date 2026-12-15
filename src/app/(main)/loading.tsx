export default function Loading() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-7xl items-center justify-center px-5">
      <div className="text-center">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-stone-200 border-t-emerald-900" />

        <p className="mt-6 text-lg font-semibold text-emerald-950">
          Loading...
        </p>

        <p className="mt-2 text-sm text-stone-500">
          Preparing something delicious.
        </p>
      </div>
    </div>
  );
}