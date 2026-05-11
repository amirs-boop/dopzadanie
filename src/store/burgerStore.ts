import { create } from 'zustand';
import type { BurgerIngredient } from '../types/ingredient';

const BASE_PRICE = 30;

const PRICES: Record<string, number> = {
  Salad: 10,
  Cheese: 50,
  Meat: 80,
  Bacon: 60,
};

type BurgerStore = {
  ingredients: BurgerIngredient[];
  addIngredient: (name: string) => void;
  removeIngredient: (name: string) => void;
  getTotalPrice: () => number;
};

const INITIAL_INGREDIENTS: BurgerIngredient[] = [
  { name: 'Salad', count: 0 },
  { name: 'Cheese', count: 0 },
  { name: 'Meat', count: 0 },
  { name: 'Bacon', count: 0 },
];

export const useBurgerStore = create<BurgerStore>((set, get) => ({
  ingredients: INITIAL_INGREDIENTS,

  addIngredient: (name: string) => {
    set((state) => ({
      ingredients: state.ingredients.map((ing) =>
        ing.name === name ? { ...ing, count: ing.count + 1 } : ing
      ),
    }));
  },

  removeIngredient: (name: string) => {
    set((state) => ({
      ingredients: state.ingredients.map((ing) =>
        ing.name === name && ing.count > 0
          ? { ...ing, count: ing.count - 1 }
          : ing
      ),
    }));
  },

  getTotalPrice: () => {
    const { ingredients } = get();
    return ingredients.reduce(
      (total, ing) => total + ing.count * (PRICES[ing.name] ?? 0),
      BASE_PRICE
    );
  },
}));
