// meal-mate/app/recipes/[id]/page.tsx

import Link from "next/link";
import { getRecipeById } from "@/data/sampleRecipes";

type RecipeParams = {
  id: string;
};

export default async function RecipeDetailsPage({
  params,
}: {
  params: Promise<RecipeParams>;
}) {
  // ⬇️ Next 15/16: params is a Promise, so await it
  const { id } = await params;

  const recipe = getRecipeById(id);

  if (!recipe) {
    return (
      <div className="space-y-4">
        <section className="card">
          <p className="text-xs text-slate-400">
            Sorry, that recipe couldn&apos;t be found.
          </p>
          <Link
            href="/recipes"
            className="mt-3 inline-block text-sm text-emerald-400 hover:underline"
          >
            ← Back to all recipes
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <section className="card">
        <p className="mb-2 text-xs uppercase tracking-[0.25em] text-emerald-400">
          Recipe Details
        </p>

        <h1 className="mb-2 text-2xl font-semibold md:text-3xl">
          {recipe.name}
        </h1>

        <p className="text-sm text-slate-300 md:text-base">{recipe.summary}</p>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-300">
          <span className="rounded-full border border-slate-700 px-3 py-1">
            {recipe.cookTime}
          </span>

          {recipe.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-slate-900 px-3 py-1 text-[11px] uppercase tracking-wide text-slate-200"
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="mt-4 text-xs text-slate-400 md:text-sm">
          In Phase 3 this page will be powered by real data from the Spoonacular
          API. For now, it demonstrates a dynamic route and detail view for a
          selected recipe.
        </p>

        <Link
          href="/recipes"
          className="mt-5 inline-block text-sm text-emerald-400 hover:underline"
        >
          ← Back to all recipes
        </Link>
      </section>
    </div>
  );
}
