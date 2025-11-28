export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-10 border-t border-slate-800">
      <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-6 text-xs text-slate-400">
        <p>© {year} Meal Mate</p>
        <p>CPAN 144 – Project Phase 1</p>
      </div>
    </footer>
  );
}
