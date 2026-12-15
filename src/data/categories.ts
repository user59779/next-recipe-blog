import type { Category } from "@/types/category";

export const categories: Category[] = [
  {
    slug: "breakfast",
    name: "Breakfast",
    description:
      "Start your day with delicious breakfasts, pancakes, eggs and more.",
    image: "🥞",
  },
  {
    slug: "lunch",
    name: "Lunch",
    description:
      "Discover fresh salads, light meals and satisfying lunch ideas.",
    image: "🥗",
  },
  {
    slug: "dinner",
    name: "Dinner",
    description:
      "Find delicious dinner recipes for relaxing evenings and family meals.",
    image: "🍝",
  },
  {
    slug: "desserts",
    name: "Desserts",
    description: "Treat yourself to cakes, brownies and other sweet desserts.",
    image: "🍰",
  },
  {
    slug: "drinks",
    name: "Drinks",
    description: "Discover refreshing smoothies and delicious homemade drinks.",
    image: "🍓",
  },
];
