import type { Recipe } from "../data/mock";

export type MatchResult = {
  recipe: Recipe;
  percent: number;
  missing: string[];
};

const norm = (s: string) => s.trim().toLowerCase();

export function matchRecipes(have: string[], list: Recipe[]): MatchResult[] {
  const haveSet = new Set(have.map(norm));

  return list
    .filter((r) => r.ingredients && r.ingredients.length > 0)
    .map((recipe) => {
      const need = recipe.ingredients!.map(norm);
      const missing = need.filter((i) => !haveSet.has(i));
      const percent = Math.round(((need.length - missing.length) / need.length) * 100);
      return { recipe, percent, missing };
    })
    .filter((r) => r.percent > 0)
    .sort((a, b) => b.percent - a.percent);
}