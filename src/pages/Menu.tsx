import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { recipes } from "../data/mock";

export default function Menu() {
  const items = recipes.filter((r) => r.description);

  return (
    <main className="px-5 pt-6">
      <div className="flex items-center justify-between text-mint-600">
        <ArrowLeft size={16} />
        <span className="text-sm font-medium">Trending</span>
        <ArrowRight size={16} />
      </div>

      <h1 className="mt-4 text-center font-display text-4xl font-extrabold uppercase">
        Café Menu
      </h1>
      <p className="mt-1 text-center text-[11px] uppercase tracking-widest text-ink/60">
        Discover what's hot in our café
      </p>

      <ul className="mt-6 space-y-4">
        {items.map((r) => (
          <li
            key={r.id}
            className="flex overflow-hidden rounded-2xl border border-blush-200 bg-blush-100 shadow-soft"
          >
            <img
              src={r.image}
              alt={r.title}
              className="h-auto w-2/5 bg-blush-200 object-cover"
            />
            <div className="flex w-3/5 flex-col p-3">
              {r.isNew && (
                <span className="w-fit rounded bg-white px-1.5 py-0.5 text-[9px] font-bold">
                  NEW
                </span>
              )}
              <h2 className="mt-1 font-display text-base font-bold uppercase">
                {r.title}
              </h2>
              <p className="mt-1 text-[11px] leading-snug text-ink/70">
                {r.description}
              </p>
              <Link
                to={`/recipe/${r.id}`}
                className="mt-3 rounded-full bg-mint-500 py-1.5 text-center text-xs font-bold text-white transition hover:bg-mint-600"
              >
                VIEW RECIPE
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}