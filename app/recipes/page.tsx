import RecipeSearch from "@/components/recipesearch";

export default function RecipesPage() {
  return (
    <div className="space-y-4">
      <section className="card">
        <p className="mb-2 text-xs uppercase tracking-[0.25em] text-emerald-400">
          Recipes
        </p>
        <h1 className="mb-2 text-2xl font-semibold md:text-3xl">
          Browse sample recipes
        </h1>
        <p className="text-sm text-slate-300">
          In later phases this page will connect to the Spoonacular API. For
          Phase 1, you can search and filter through a small set of mock
          recipes to demonstrate state and props.
        </p>
      </section>

      <RecipeSearch />
    </div>
  );
}
