"use client";

import { useState } from "react";

type DayKey = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";

const days: DayKey[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

interface DayPlanCardProps {
  day: DayKey;
  meal: string;
  onChange: (day: DayKey, value: string) => void;
}

function DayPlanCard({ day, meal, onChange }: DayPlanCardProps) {
  const isFilled = meal.trim().length > 0;

  return (
    <div
      className={`space-y-2 rounded-2xl border p-4 transition ${
        isFilled
          ? "border-emerald-500/80 bg-slate-900"
          : "border-slate-800 bg-slate-950/70"
      }`}
    >
      <h3 className="text-sm font-semibold text-slate-100">{day}</h3>
      <textarea
        value={meal}
        onChange={(e) => onChange(day, e.target.value)}
        placeholder="Type a quick dinner idea..."
        className="h-20 w-full resize-none rounded-xl border border-slate-700 bg-slate-950/80 px-3 py-2 text-xs text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500/70 md:text-sm"
      />
      <p className="text-[11px] text-slate-400">
        Keep it short and realistic – “Taco night” is perfect.
      </p>
    </div>
  );
}

export default function MealPlanner() {
  const [plan, setPlan] = useState<Record<DayKey, string>>({
    Mon: "",
    Tue: "",
    Wed: "",
    Thu: "",
    Fri: "",
    Sat: "",
    Sun: "",
  });

  const handleChange = (day: DayKey, value: string) => {
    setPlan((prev) => ({
      ...prev,
      [day]: value,
    }));
  };

  const clearPlan = () => {
    setPlan({
      Mon: "",
      Tue: "",
      Wed: "",
      Thu: "",
      Fri: "",
      Sat: "",
      Sun: "",
    });
  };

  const hasAnyMeals = Object.values(plan).some((v) => v.trim() !== "");

  return (
    <section className="card mt-4 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs text-slate-400 md:text-sm">
          Type one simple idea for each day – you can mix takeout, leftovers,
          and real cooking nights.
        </p>
        <button
          type="button"
          onClick={clearPlan}
          className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300 transition hover:border-emerald-500 hover:text-emerald-300"
        >
          Clear week
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
        {days.map((day) => (
          <DayPlanCard
            key={day}
            day={day}
            meal={plan[day]}
            onChange={handleChange}
          />
        ))}
      </div>

      <div className="space-y-2 rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
        <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
          Week at a glance
        </h2>
        {hasAnyMeals ? (
          <ul className="space-y-1 text-xs text-slate-200 md:text-sm">
            {days.map((day) => (
              <li key={day}>
                <span className="mr-2 font-semibold">{day}:</span>
                {plan[day].trim() || (
                  <span className="text-slate-500">No plan yet</span>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-slate-400 md:text-sm">
            Start typing in a few meal ideas above to see your simple weekly
            plan here.
          </p>
        )}
      </div>
    </section>
  );
}
