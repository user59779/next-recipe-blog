import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { recipes } from "@/data/recipes";

interface RecipePageProps {
  params: Promise<{
    slug: string;
  }>;
}

interface GenerateMetadataProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: GenerateMetadataProps): Promise<Metadata> {
  const { slug } = await params;

  const recipe = recipes.find((item) => item.slug === slug);

  if (!recipe) {
    return {
      title: "Recipe Not Found",
    };
  }

  return {
    title: recipe.title,
    description: recipe.description,
  };
}

export function generateStaticParams() {
  return recipes.map((recipe) => ({
    slug: recipe.slug,
  }));
}

export default async function RecipePage({
  params,
}: RecipePageProps) {
  const { slug } = await params;

  const recipe = recipes.find((item) => item.slug === slug);

  if (!recipe) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-5xl px-5 py-16">
      <Link
        href="/recipes"
        className="text-sm font-medium text-emerald-800 hover:text-orange-600"
      >
        ← Back to recipes
      </Link>

      <header className="mt-8">
        <span className="rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-800">
          {recipe.category}
        </span>

        <h1 className="mt-6 text-4xl font-bold tracking-tight text-emerald-950 md:text-5xl">
          {recipe.title}
        </h1>

        <p className="mt-5 max-w-3xl text-lg leading-8 text-stone-600">
          {recipe.description}
        </p>
      </header>

      <div className="mt-10 flex min-h-72 items-center justify-center rounded-3xl bg-orange-50 py-12">
        <span className="text-9xl">{recipe.image}</span>
      </div>

      <div className="mt-8 grid grid-cols-3 gap-4 rounded-2xl bg-[#f5f3eb] p-6 text-center">
        <div>
          <p className="text-sm text-stone-500">Cooking time</p>
          <p className="mt-2 text-xl font-bold text-emerald-950">
            {recipe.cookingTime} min
          </p>
        </div>

        <div>
          <p className="text-sm text-stone-500">Servings</p>
          <p className="mt-2 text-xl font-bold text-emerald-950">
            {recipe.servings}
          </p>
        </div>

        <div>
          <p className="text-sm text-stone-500">Difficulty</p>
          <p className="mt-2 text-xl font-bold text-emerald-950">
            {recipe.difficulty}
          </p>
        </div>
      </div>

      <div className="mt-16 grid gap-12 md:grid-cols-[1fr_1.5fr]">
        <section>
          <h2 className="text-2xl font-bold text-emerald-950">
            Ingredients
          </h2>

          <ul className="mt-6 space-y-4">
            {recipe.ingredients.map((ingredient, index) => (
              <li
                key={index}
                className="flex items-start gap-3 border-b border-stone-200 pb-3 text-stone-700"
              >
                <span className="mt-1 text-orange-500">✓</span>
                {ingredient}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-emerald-950">
            Instructions
          </h2>

          <ol className="mt-6 space-y-6">
            {recipe.instructions.map((instruction, index) => (
              <li key={index} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-900 font-semibold text-white">
                  {index + 1}
                </span>

                <p className="pt-1 leading-7 text-stone-600">
                  {instruction}
                </p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  );
}