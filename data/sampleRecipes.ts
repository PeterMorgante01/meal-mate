// meal-mate/data/sampleRecipes.ts

export type RecipeTag =
  | "quick"
  | "vegetarian"
  | "family"
  | "high-protein"
  | "breakfast"
  | "prep-ahead";

export interface Recipe {
  id: string; // keep ids as strings for simple matching
  name: string;
  tags: RecipeTag[];
  summary: string;
  cookTime: string;
}

export const sampleRecipes: Recipe[] = [
  {
    id: "1",
    name: "Lemon Garlic Pasta",
    tags: ["quick", "vegetarian"],
    cookTime: "20 minutes · 2 servings",
    summary:
      "Bright, cozy pasta tossed with olive oil, garlic, and lemon – perfect for busy weeknights.",
  },
  {
    id: "2",
    name: "Sheet Pan Chicken & Veggies",
    tags: ["family", "high-protein"],
    cookTime: "35 minutes · 4 servings",
    summary:
      "Chicken thighs and mixed vegetables roasted together on one pan for minimal cleanup.",
  },
  {
    id: "3",
    name: "Overnight Oats with Berries",
    tags: ["breakfast", "prep-ahead"],
    cookTime: "10 minutes prep · chill overnight",
    summary:
      "Creamy oats you mix the night before and top with berries for a grab-and-go breakfast.",
  },
  {
    id: "4",
    name: "One-Pot Lentil Curry",
    tags: ["vegetarian", "high-protein"],
    cookTime: "40 minutes · 4 servings",
    summary:
      "Comforting red lentils simmered in a mild curry broth with coconut milk.",
  },
];

export function getRecipeById(id: string): Recipe | undefined {
  // simple string comparison, no Number() nonsense
  return sampleRecipes.find((recipe) => recipe.id === id);
}
