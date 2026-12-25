import { useState } from "react";
import { Sparkles, Wand2, X } from "lucide-react";
import { recipes } from "../data/mock";
import { matchRecipes, type MatchResult } from "../lib/match";

export default function CookAI() {
  const [text, setText] = useState("");
  const [items, setItems] = useState<string[]>([]);
  const [results, setResults] = useState<MatchResult[] | null>(null);
  const [loading, setLoading] = useState(false);

  const addItem = () => {
    const value = text.trim().toLowerCase();
    if (value && !items.includes(value)) setItems([...items, value]);
    setText("");
  };

  const removeItem = (name: string) =>
    setItems(items.filter((i) => i !== name));

  const generate = () => {
    if (items.length === 0) return;
    setLoading(true);
    setResults(null);
    // Імітація запиту до ШІ. Пізніше тут буде fetch на бекенд.
    setTimeout(() => {
      setResults(matchRecipes(items, recipes));
      setLoading(false);
    }, 1500);
  };

  return (
    <main className="px-5 pt-8">
      <h1 className="text-center font-display text-4xl font-extrabold uppercase leading-tight">
        AI Recipe
        <br />
        Generator
      </h1>
      <p className="mt-2 text-center text-[11px] uppercase tracking-widest text-ink/60">
        Tell our AI what you have in your kitchen
      </p>

      {/* Поле вводу */}
      <div className="mt-6 flex items-center rounded-full border border-mint-500/40 bg-white px-4 py-2 shadow-soft">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addItem()}
          placeholder="flour, eggs, milk..."
          className="w-full bg-transparent text-sm outline-none placeholder:text-ink/40"
        />
        <button onClick={addItem} aria-label="Add ingredient" className="text-mint-600">
          <Wand2 size={18} />
        </button>
      </div>

      {/* Додані продукти */}
      {items.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {items.map((i) => (
            <li
              key={i}
              className="flex items-center gap-1 rounded-full bg-mint-100 px-3 py-1 text-xs font-medium text-mint-600"
            >
              {i}
              <button onClick={() => removeItem(i)} aria-label={`Remove ${i}`}>
                <X size={12} />
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Кнопка */}
      <button
        onClick={generate}
        disabled={loading || items.length === 0}
        className="mx-auto mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-mint-500 py-3 font-bold tracking-wide text-white shadow-soft transition hover:bg-mint-600 disabled:opacity-50"
      >
        <Sparkles size={18} className={loading ? "animate-spin" : ""} />
        {loading ? "COOKING..." : "GENERATE"}
      </button>

      {/* Результати */}
      {results && (
        <section className="mt-8 space-y-3">
          <h2 className="font-display text-lg font-bold">You can cook</h2>

          {results.length === 0 && (
            <p className="text-sm text-ink/60">
              Nothing found yet. Try adding more ingredients.
            </p>
          )}

          {results.map(({ recipe, percent, missing }) => (
            <article
              key={recipe.id}
              className="rounded-2xl border border-blush-200 bg-white p-4 shadow-soft"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-bold">{recipe.title}</h3>
                <span className="text-sm font-bold text-mint-600">{percent}%</span>
              </div>

              <div className="mt-2 h-2 overflow-hidden rounded-full bg-blush-100">
                <div
                  className="h-full rounded-full bg-mint-500 transition-all"
                  style={{ width: `${percent}%` }}
                />
              </div>

              {missing.length > 0 ? (
                <p className="mt-3 text-xs text-ink/70">
                  <span className="font-bold text-rose-ink">Need to buy: </span>
                  {missing.join(", ")}
                </p>
              ) : (
                <p className="mt-3 text-xs font-bold text-mint-600">
                  You have everything!
                </p>
              )}
            </article>
          ))}
        </section>
      )}
    </main>
  );
}