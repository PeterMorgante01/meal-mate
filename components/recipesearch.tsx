"use client";

import { useMemo, useState } from "react";

const sampleRecipes = [
  { id: 1, name: "Lemon Garlic Pasta", tags: ["quick", "vegetarian"] },
  { id: 2, name: "Sheet Pan Chicken & Veggies", tags: ["family", "high-protein"] },
  { id: 3, name: "Overnight Oats with Berries", tags: ["breakfast", "prep-ahead"] },
  { id: 4, name: "One-Pot Lentil Curry", tags: ["vegetarian", "high-protein"] },
];

export default function RecipeSearch() {
  const [query, setQuery] = useState("");
  const [filterTag, setFilterTag] = useState("all");

  const filtered = useMemo(
    () =>
      sampleRecipes.filter((recipe) => {
        const matchesQuery = recipe.name
          .toLowerCase()
          .includes(query.toLowerCase().trim());
        const matchesTag =
          filterTag === "all" || recipe.tags.includes(filterTag);
        return matchesQuery && matchesTag;
      }),
    [query, filterTag]
  );

  return (
    <section className="card mt-4 space-y-4">
      <div className="flex flex-col gap-3 md:flex-row">
        <input
          type="text"
          placeholder="Search by recipe name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500/70"
        />

        <select
          value={filterTag}
          onChange={(e) => setFilterTag(e.target.value)}
          className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500/70 md:w-52"
        >
          <option value="all">All types</option>
          <option value="quick">Quick</option>
          <option value="vegetarian">Vegetarian</option>
          <option value="family">Family</option>
          <option value="high-protein">High protein</option>
          <option value="breakfast">Breakfast</option>
          <option value="prep-ahead">Prep-ahead</option>
        </select>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {filtered.map((recipe) => (
          <article
            key={recipe.id}
            className="rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-3"
          >
            <h3 className="mb-1 text-sm font-semibold text-slate-100">
              {recipe.name}
            </h3>
            <div className="flex flex-wrap gap-1">
              {recipe.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-slate-800 px-2 py-0.5 text-[11px] uppercase tracking-wide text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}

        {filtered.length === 0 && (
          <p className="col-span-full text-sm text-slate-400">
            No recipes match that search yet. Try clearing the filters.
          </p>
        )}
      </div>
    </section>
  );
}
