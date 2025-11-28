import HomeQuickIdea from "@/components/homequickidea";

export default function HomePage() {
  return (
    <div className="space-y-6">
      <section className="card">
        <p className="mb-3 text-xs uppercase tracking-[0.25em] text-emerald-400">
          Welcome to Meal Mate
        </p>
        <h1 className="mb-3 text-3xl font-semibold md:text-4xl">
          Smart recipes and simple planning for real-life weeknights.
        </h1>
        <p className="text-sm text-slate-300 md:text-base">
          Meal Mate helps you discover cozy recipes and build a realistic weekly
          meal plan. This Phase 1 prototype focuses on navigation, layout, and
          basic interactive components before we connect to the Spoonacular API.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="card">
          <h2 className="mb-1 text-sm font-semibold">Discover recipes</h2>
          <p className="text-sm text-slate-300">
            Browse sample recipes and practice searching by mood or ingredient.
          </p>
        </div>
        <div className="card">
          <h2 className="mb-1 text-sm font-semibold">Plan your week</h2>
          <p className="text-sm text-slate-300">
            Use a simple planner to jot down one main meal idea for each day.
          </p>
        </div>
        <div className="card">
          <h2 className="mb-1 text-sm font-semibold">Stay realistic</h2>
          <p className="text-sm text-slate-300">
            Balance quick “I&apos;m tired” dinners with one or two fun weekend
            cooking projects.
          </p>
        </div>
      </section>

      <HomeQuickIdea />
    </div>
  );
}
