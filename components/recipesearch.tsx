"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  sampleRecipes,
  type RecipeTag,
} from "@/data/sampleRecipes";
import styles from "./recipesearch.module.css";

export default function RecipeSearch() {
  const [query, setQuery] = useState("");
  const [filterTag, setFilterTag] = useState<RecipeTag | "all">("all");
  const [activeId, setActiveId] = useState<number | null>(null);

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
          className="flex-1 rounded-xl border border-slate-700 bg-slate-950/90 px-3 py-2 text-sm text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500/70"
        />

        <div className="flex flex-col gap-1 md:w-52">
          <label className={styles.filterLabel}>Filter by tag</label>
          <select
            value={filterTag}
            onChange={(e) =>
              setFilterTag(e.target.value as RecipeTag | "all")
            }
            className={`w-full rounded-xl border border-slate-700 bg-slate-950/90 px-3 py-2 text-sm text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500/70 ${styles.filterSelect}`}
          >
            <option value="all">All recipes</option>
            <option value="quick">Quick</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="family">Family</option>
            <option value="high-protein">High protein</option>
            <option value="breakfast">Breakfast</option>
            <option value="prep-ahead">Prep-ahead</option>
          </select>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {filtered.map((recipe) => {
          const isActive = recipe.id === activeId;

          return (
            <article
              key={recipe.id}
              onClick={() => setActiveId(recipe.id)}
              className={`cursor-pointer rounded-2xl border px-4 py-3 transition hover:border-emerald-500/70 hover:bg-slate-900 ${
                isActive
                  ? "border-emerald-500/80 bg-slate-900"
                  : "border-slate-800 bg-slate-950/70"
              }`}
            >
              <h3 className="mb-1 text-sm font-semibold text-slate-100">
                {recipe.name}
              </h3>

              <p className="mb-2 text-xs text-slate-400">
                {recipe.summary}
              </p>

              <div className="mb-2 flex flex-wrap gap-1">
                {recipe.tags.map((tag) => (
                  <span key={tag} className={styles.tagPill}>
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <p>{recipe.cookTime}</p>
                <Link
                  href={`/recipes/${recipe.id}`}
                  className="text-emerald-400 hover:underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  View details →
                </Link>
              </div>
            </article>
          );
        })}

        {filtered.length === 0 && (
          <p className="col-span-full text-sm text-slate-400">
            No recipes match that search yet. Try clearing the filters.
          </p>
        )}
      </div>
    </section>
  );
}
