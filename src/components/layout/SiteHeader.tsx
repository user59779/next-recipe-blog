import Link from "next/link";
import SiteNavigation from "./SiteNavigation";

export default function SiteHeader() {
  return (
    <header className="border-b border-stone-200 bg-[#fffdf8]">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 px-5 py-6 md:flex-row md:justify-between">
        <Link
          href="/"
          className="text-3xl font-bold tracking-tight text-emerald-900"
        >
          Tasty<span className="text-orange-500">.</span>
        </Link>

        <SiteNavigation />

        <Link
          href="/recipes"
          className="rounded-full bg-emerald-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
        >
          Explore Recipes
        </Link>
      </div>
    </header>
  );
}