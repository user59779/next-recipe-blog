export type RecipeCategory =
  | "Breakfast"
  | "Lunch"
  | "Dinner"
  | "Desserts"
  | "Drinks";

export type RecipeDifficulty = "Easy" | "Medium" | "Hard";

export interface Recipe {
  id: number;
  slug: string;
  title: string;
  description: string;
  category: RecipeCategory;
  difficulty: RecipeDifficulty;
  cookingTime: number;
  servings: number;
  image: string;
  ingredients: string[];
  instructions: string[];
}
