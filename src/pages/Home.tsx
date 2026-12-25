import { Bell } from "lucide-react";
import RecipeCard from "../components/RecipeCard";
import { recipes } from "../data/mock";

export default function Home() {
  return (
    <main className="px-5 pt-6">
      <header className="flex items-center justify-between">
        <h1 className="font-display text-3xl font-extrabold">Hello, User!</h1>
        <button className="rounded-full bg-blush-200 p-2 text-rose-ink">
          <Bell size={18} />
        </button>
      </header>

      <section className="mt-6">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="font-bold">Your Favorite Recipes</h2>
          <a className="text-xs text-mint-600">See all</a>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {recipes.map((r) => (
            <RecipeCard key={r.id} recipe={r} />
          ))}
        </div>
      </section>
    </main>
  );
}