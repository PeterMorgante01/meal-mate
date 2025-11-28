"use client";

import { useState } from "react";

const ideas = [
  "Quick veggie stir-fry with rice",
  "Sheet-pan chicken with roasted veggies",
  "15-minute lemon garlic pasta",
  "Breakfast-for-dinner omelette and toast",
];

export default function HomeQuickIdea() {
  const [index, setIndex] = useState(0);

  function nextIdea() {
    setIndex((prev) => (prev + 1) % ideas.length);
  }

  return (
    <section className="card mt-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Quick Idea
          </h2>
          <p className="mb-2 text-lg font-medium">{ideas[index]}</p>
          <p className="text-xs text-slate-400">
            Click the button to shuffle through simple dinner ideas.
          </p>
        </div>
        <button
          onClick={nextIdea}
          className="rounded-xl border border-emerald-500/70 px-3 py-2 text-sm font-semibold transition hover:bg-emerald-500 hover:text-slate-950"
        >
          New idea
        </button>
      </div>
    </section>
  );
}
