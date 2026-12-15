import type { Metadata } from "next";

import CategoryCard from "@/components/recipes/CategoryCard";
import { categories } from "@/data/categories";
import { recipes } from "@/data/recipes";

export const metadata: Metadata = {
  title: "Categories",
  description:
    "Explore recipe categories and discover delicious meals for every occasion.",
};

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16">
      <header className="mb-12 text-center">
        <span className="text-sm font-semibold uppercase tracking-widest text-orange-600">
          Find your inspiration
        </span>

        <h1 className="mt-4 text-4xl font-bold text-emerald-950 md:text-5xl">
          Recipe Categories
        </h1>

        <p className="mx-auto mt-5 max-w-2xl leading-8 text-stone-600">
          Explore our recipe collections and find something
          delicious to prepare today.
        </p>
      </header>

      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => {
          const recipeCount = recipes.filter(
            (recipe) => recipe.category === category.name,
          ).length;

          return (
            <CategoryCard
              key={category.slug}
              category={category}
              recipeCount={recipeCount}
            />
          );
        })}
      </div>
    </div>
  );
}