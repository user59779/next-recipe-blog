import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import RecipeCard from "@/components/recipes/RecipeCard";
import { categories } from "@/data/categories";
import { recipes } from "@/data/recipes";

interface CategoryPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;

  const category = categories.find((item) => item.slug === slug);

  if (!category) {
    return {
      title: "Category Not Found",
    };
  }

  return {
    title: category.name,
    description: category.description,
  };
}

export function generateStaticParams() {
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

export default async function CategoryPage({
  params,
}: CategoryPageProps) {
  const { slug } = await params;

  const category = categories.find((item) => item.slug === slug);

  if (!category) {
    notFound();
  }

  const categoryRecipes = recipes.filter(
    (recipe) => recipe.category === category.name,
  );

  return (
    <div className="mx-auto max-w-7xl px-5 py-16">
      <Link
        href="/categories"
        className="text-sm font-medium text-emerald-800 hover:text-orange-600"
      >
        ← Back to categories
      </Link>

      <header className="mb-12 mt-10 text-center">
        <div className="text-8xl">{category.image}</div>

        <h1 className="mt-6 text-4xl font-bold text-emerald-950 md:text-5xl">
          {category.name} Recipes
        </h1>

        <p className="mx-auto mt-5 max-w-2xl leading-8 text-stone-600">
          {category.description}
        </p>

        <p className="mt-5 text-sm font-medium text-emerald-800">
          {categoryRecipes.length} recipes available
        </p>
      </header>

      {categoryRecipes.length > 0 ? (
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {categoryRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl bg-[#f5f3eb] px-6 py-16 text-center">
          <h2 className="text-2xl font-bold text-emerald-950">
            No recipes yet
          </h2>

          <p className="mt-3 text-stone-600">
            We are working on adding recipes to this category.
          </p>
        </div>
      )}
    </div>
  );
}