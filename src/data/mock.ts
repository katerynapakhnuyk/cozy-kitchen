export interface Recipe {
  id: string;
  title: string;
  image: string;
  category?: string;
  time?: string;
}

export const recipes: Recipe[] = [
  {
    id: "1",
    title: "Pistachio Roll",
    image: "/images/roll.png",
    category: "Bakery",
    time: "25 min"
  },
  {
    id: "2",
    title: "Pumpkin Latte",
    image: "/images/latte.png",
    category: "Drinks",
    time: "10 min"
  },
  {
    id: "3",
    title: "Matcha Cake",
    image: "/images/tort.png",
    category: "Dessert",
    time: "35 min"
  }
];