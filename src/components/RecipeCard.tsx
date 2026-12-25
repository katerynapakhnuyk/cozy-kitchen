import type { Recipe } from "../data/mock";

interface RecipeCardProps {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <div className="flex-shrink-0 w-[140px] bg-white rounded-2xl p-2.5 shadow-sm border border-rose-100 flex flex-col gap-2 cursor-pointer hover:shadow-md transition">
      {/* Контейнер для зображення */}
      <div className="w-full h-[120px] rounded-xl overflow-hidden bg-rose-50 relative">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            // Заглушка, якщо картинка не завантажиться
            (e.target as HTMLImageElement).src = "https://placehold.co/140x120/fecdd3/881337?text=" + recipe.title;
          }}
        />
        {recipe.time && (
          <span className="absolute bottom-1.5 right-1.5 bg-black/40 text-white text-[10px] px-1.5 py-0.5 rounded-full backdrop-blur-xs">
            {recipe.time}
          </span>
        )}
      </div>

      {/* Інформація про рецепт */}
      <div className="flex flex-col gap-0.5 px-1">
        {recipe.category && (
          <span className="text-[10px] text-rose-400 font-medium tracking-wide uppercase">
            {recipe.category}
          </span>
        )}
        <h3 className="font-bold text-sm text-neutral-800 leading-tight line-clamp-2">
          {recipe.title}
        </h3>
      </div>
    </div>
  );
}