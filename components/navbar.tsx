import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <nav className="max-w-5xl mx-auto flex items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          <span className="text-emerald-400">Meal</span>
          <span className="text-slate-100">Mate</span>
        </Link>

        <div className="flex gap-4 text-sm text-slate-300">
          <Link href="/" className="hover:text-emerald-400">
            Home
          </Link>
          <Link href="/recipes" className="hover:text-emerald-400">
            Recipes
          </Link>
          <Link href="/planner" className="hover:text-emerald-400">
            Planner
          </Link>
        </div>
      </nav>
    </header>
  );
}
