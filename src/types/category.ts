import type { RecipeCategory } from "@/types/recipe";

export interface Category {
  slug: string;
  name: RecipeCategory;
  description: string;
  image: string;
}
