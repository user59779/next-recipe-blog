import Link from "next/link";

import type { Recipe } from "@/types/recipe";

interface RecipeCardProps {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-stone-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <Link
        href={`/recipes/${recipe.slug}`}
        className="block"
        aria-label={`View recipe: ${recipe.title}`}
      >
        <div className="flex aspect-[4/3] items-center justify-center bg-orange-50 transition-colors group-hover:bg-orange-100">
          <span className="text-8xl transition-transform duration-300 group-hover:scale-110">
            {recipe.image}
          </span>
        </div>
      </Link>

      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
            {recipe.category}
          </span>

          <span className="text-xs text-stone-500">
            {recipe.cookingTime} min
          </span>
        </div>

        <Link href={`/recipes/${recipe.slug}`}>
          <h2 className="mt-4 text-xl font-bold text-emerald-950 transition-colors group-hover:text-orange-600">
            {recipe.title}
          </h2>
        </Link>

        <p className="mt-3 line-clamp-2 text-sm leading-6 text-stone-600">
          {recipe.description}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4">
          <span className="text-sm text-stone-500">
            {recipe.servings} servings
          </span>

          <span className="text-sm font-medium text-emerald-800">
            {recipe.difficulty}
          </span>
        </div>
      </div>
    </article>
  );
}