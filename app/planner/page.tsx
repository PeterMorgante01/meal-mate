import MealPlanner from "@/components/mealplanner";

export default function PlannerPage() {
  return (
    <div className="space-y-4">
      <section className="card">
        <p className="mb-2 text-xs uppercase tracking-[0.25em] text-emerald-400">
          Planner
        </p>
        <h1 className="mb-2 text-2xl font-semibold md:text-3xl">
          Map out a gentle weekly meal plan
        </h1>
        <p className="text-sm text-slate-300">
          Jot down one main idea for each day of the week. In future phases,
          these slots will connect to real recipes and grocery lists.
        </p>
      </section>

      <MealPlanner />
    </div>
  );
}
