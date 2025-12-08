// Placeholder API helper for Phase 3.
// Right now this just returns the local sampleRecipes array,
// but in the next phase you can replace the body of this function
// with a real fetch() call to the Spoonacular API.

import {
  sampleRecipes,
  type Recipe,
  type RecipeTag,
} from "@/data/sampleRecipes";


export async function fetchRecipesPlaceholder(
  query: string,
  tag: RecipeTag | "all"
): Promise<Recipe[]> {
  console.log("[fetchRecipesPlaceholder] This will call Spoonacular in Phase 3", {
    query,
    tag,
  });

  // In Phase 3 you might filter on the server instead.
  // For now we simply hand back the local sample data.
  return Promise.resolve(sampleRecipes);
}
