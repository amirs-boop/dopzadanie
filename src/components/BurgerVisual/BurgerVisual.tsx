import type { BurgerIngredient } from '../../types/ingredient';
import './BurgerVisual.css';

type Props = {
  ingredients: BurgerIngredient[];
};

const INGREDIENT_COLORS: Record<string, string> = {
  Salad: '#addb5b',
  Cheese: '#f4d03f',
  Meat: '#7f3d0a',
  Bacon: '#c0392b',
};

export const BurgerVisual = ({ ingredients }: Props) => {
  const layers: string[] = [];

  ingredients.forEach((ing) => {
    for (let i = 0; i < ing.count; i++) {
      layers.push(ing.name);
    }
  });

  return (
    <div className="Burger">
      <div className="BreadTop">
        <div className="Seeds1" />
        <div className="Seeds2" />
      </div>

      {layers.map((name, idx) => (
        <div
          key={idx}
          className={`ingredient-layer ${name.toLowerCase()}-layer`}
          style={{ backgroundColor: INGREDIENT_COLORS[name] }}
        />
      ))}

      <div className="BreadBottom" />
    </div>
  );
};
