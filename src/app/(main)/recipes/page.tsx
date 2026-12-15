import type { Metadata } from "next";
import Link from "next/link";

import RecipeCard from "@/components/recipes/RecipeCard";
import { categories } from "@/data/categories";
import { recipes } from "@/data/recipes";
import type { RecipeDifficulty } from "@/types/recipe";

export const metadata: Metadata = {
  title: "Recipes",
  description:
    "Explore delicious recipes for breakfast, lunch, dinner and desserts.",
};

interface RecipesPageProps {
  searchParams: Promise<{
    q?: string | string[];
    category?: string | string[];
    difficulty?: string | string[];
    sort?: string | string[];
  }>;
}

const difficulties: RecipeDifficulty[] = ["Easy", "Medium", "Hard"];

const sortOptions = [
  { value: "title-asc", label: "Name: A to Z" },
  { value: "time-asc", label: "Cooking time: shortest first" },
  { value: "time-desc", label: "Cooking time: longest first" },
];

function getSingleValue(value: string | string[] | undefined): string {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export default async function RecipesPage({
  searchParams,
}: RecipesPageProps) {
  const params = await searchParams;

  const query = getSingleValue(params.q).trim();
  const categorySlug = getSingleValue(params.category);
  const difficulty = getSingleValue(params.difficulty);
  const sort = getSingleValue(params.sort);

  const selectedCategory = categories.find(
    (category) => category.slug === categorySlug,
  );

  const selectedDifficulty = difficulties.includes(
    difficulty as RecipeDifficulty,
  )
    ? (difficulty as RecipeDifficulty)
    : "";

  const selectedSort = sortOptions.some((option) => option.value === sort)
    ? sort
    : "title-asc";

  // 1. Початковий список рецептів.
  let filteredRecipes = [...recipes];

  // 2. Пошук за назвою та описом.
  if (query) {
    const normalizedQuery = query.toLowerCase();

    filteredRecipes = filteredRecipes.filter((recipe) => {
      return (
        recipe.title.toLowerCase().includes(normalizedQuery) ||
        recipe.description.toLowerCase().includes(normalizedQuery)
      );
    });
  }

  // 3. Фільтрація за категорією.
  if (selectedCategory) {
    filteredRecipes = filteredRecipes.filter(
      (recipe) => recipe.category === selectedCategory.name,
    );
  }

  // 4. Фільтрація за складністю.
  if (selectedDifficulty) {
    filteredRecipes = filteredRecipes.filter(
      (recipe) => recipe.difficulty === selectedDifficulty,
    );
  }

  // 5. Сортування.
  switch (selectedSort) {
    case "time-asc":
      filteredRecipes.sort(
        (a, b) => a.cookingTime - b.cookingTime,
      );
      break;

    case "time-desc":
      filteredRecipes.sort(
        (a, b) => b.cookingTime - a.cookingTime,
      );
      break;

    case "title-asc":
    default:
      filteredRecipes.sort((a, b) =>
        a.title.localeCompare(b.title),
      );
      break;
  }

  const hasFilters = Boolean(
    query || selectedCategory || selectedDifficulty,
  );

  return (
    <div className="mx-auto max-w-7xl px-5 py-16">
      {/* Page header */}
      <header className="mb-12 text-center">
        <span className="text-sm font-semibold uppercase tracking-widest text-orange-600">
          Our collection
        </span>

        <h1 className="mt-4 text-4xl font-bold text-emerald-950 md:text-5xl">
          Explore Our Recipes
        </h1>

        <p className="mx-auto mt-5 max-w-2xl leading-8 text-stone-600">
          Discover delicious meals, simple cooking ideas and
          new recipes for every occasion.
        </p>
      </header>

      {/* Filters */}
      <section className="mb-12 rounded-2xl border border-stone-200 bg-white p-6">
        <h2 className="mb-6 text-xl font-bold text-emerald-950">
          Find your recipe
        </h2>

        <form
          action="/recipes"
          method="GET"
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-4"
        >
          {/* Search */}
          <div>
            <label
              htmlFor="recipe-search"
              className="mb-2 block text-sm font-medium text-stone-700"
            >
              Search
            </label>

            <input
              id="recipe-search"
              type="search"
              name="q"
              defaultValue={query}
              placeholder="Search recipes..."
              className="w-full rounded-xl border border-stone-300 px-4 py-3 text-sm outline-none transition-colors focus:border-emerald-700"
            />
          </div>

          {/* Category */}
          <div>
            <label
              htmlFor="recipe-category"
              className="mb-2 block text-sm font-medium text-stone-700"
            >
              Category
            </label>

            <select
              id="recipe-category"
              name="category"
              defaultValue={selectedCategory?.slug ?? ""}
              className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-emerald-700"
            >
              <option value="">All categories</option>

              {categories.map((category) => (
                <option key={category.slug} value={category.slug}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          {/* Difficulty */}
          <div>
            <label
              htmlFor="recipe-difficulty"
              className="mb-2 block text-sm font-medium text-stone-700"
            >
              Difficulty
            </label>

            <select
              id="recipe-difficulty"
              name="difficulty"
              defaultValue={selectedDifficulty}
              className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-emerald-700"
            >
              <option value="">All difficulties</option>

              {difficulties.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div>
            <label
              htmlFor="recipe-sort"
              className="mb-2 block text-sm font-medium text-stone-700"
            >
              Sort by
            </label>

            <select
              id="recipe-sort"
              name="sort"
              defaultValue={selectedSort}
              className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-emerald-700"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-3 md:col-span-2 lg:col-span-4">
            <button
              type="submit"
              className="rounded-full bg-emerald-900 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
            >
              Apply filters
            </button>

            <Link
              href="/recipes"
              className="rounded-full border border-stone-300 px-7 py-3 text-sm font-semibold text-stone-700 transition-colors hover:bg-stone-100"
            >
              Reset filters
            </Link>
          </div>
        </form>
      </section>

      {/* Recipe list */}
      <section>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-emerald-950">
              {hasFilters ? "Search Results" : "All Recipes"}
            </h2>

            <p className="mt-1 text-sm text-stone-500">
              Found {filteredRecipes.length}{" "}
              {filteredRecipes.length === 1 ? "recipe" : "recipes"}
            </p>
          </div>
        </div>

        {filteredRecipes.length > 0 ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-[#f5f3eb] px-6 py-20 text-center">
            <span className="text-6xl">🔎</span>

            <h2 className="mt-6 text-2xl font-bold text-emerald-950">
              No recipes found
            </h2>

            <p className="mt-3 text-stone-600">
              Try changing your search or filter options.
            </p>

            <Link
              href="/recipes"
              className="mt-7 inline-block rounded-full bg-emerald-900 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
            >
              Show all recipes
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}