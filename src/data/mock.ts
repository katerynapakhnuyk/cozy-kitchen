export type Recipe = {
  id: number;
  title: string;
  image: string;
  isNew?: boolean;
  description?: string;
  ingredients?: string[];
};

export const recipes: Recipe[] = [
  {
    id: 1,
    title: "Pistachio Roll",
    image: "/images/roll.png",
    isNew: true,
    description: "Fluffy cinnamon dough swirled with premium pistachio paste.",
    ingredients: ["flour", "milk", "eggs", "salt", "yeast", "pistachio paste", "vanilla", "cinnamon", "butter", "sugar"],
  },
  {
    id: 2,
    title: "Pumpkin Latte",
    image: "/images/latte.png",
    isNew: true,
    description: "Rich espresso with organic pumpkin purée and fall spices.",
    ingredients: ["espresso", "milk", "pumpkin puree", "cinnamon", "sugar", "nutmeg"],
  },
  {
    id: 3,
    title: "Matcha Cake",
    image: "/images/tort.png",
    isNew: true,
    description: "Soft sponge with earthy matcha and light cream frosting.",
    ingredients: ["flour", "eggs", "sugar", "matcha", "butter", "milk", "cream"],
  },
  {
    id: 4,
    title: "Pecan Swirl",
    image: "/images/Pecan_swirl.png",
    description: "Caramelised pecans folded into buttery brioche dough.",
    ingredients: ["flour", "eggs", "butter", "pecans", "sugar", "milk", "yeast"],
  },
];