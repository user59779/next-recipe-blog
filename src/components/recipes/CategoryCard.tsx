import Link from "next/link";

import type { Category } from "@/types/category";

interface CategoryCardProps {
  category: Category;
  recipeCount: number;
}

export default function CategoryCard({
  category,
  recipeCount,
}: CategoryCardProps) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group flex flex-col items-center rounded-2xl border border-stone-200 bg-white p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl"
    >
      <div className="flex h-32 w-full items-center justify-center rounded-xl bg-orange-50 transition-colors group-hover:bg-orange-100">
        <span className="text-7xl transition-transform duration-300 group-hover:scale-110">
          {category.image}
        </span>
      </div>

      <h2 className="mt-6 text-2xl font-bold text-emerald-950 transition-colors group-hover:text-orange-600">
        {category.name}
      </h2>

      <p className="mt-3 text-sm leading-6 text-stone-600">
        {category.description}
      </p>

      <span className="mt-5 text-sm font-semibold text-emerald-800">
        {recipeCount} recipes →
      </span>
    </Link>
  );
}