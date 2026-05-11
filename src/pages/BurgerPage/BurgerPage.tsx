import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import baconImage from '../../assets/bacon.png';
import cheeseImage from '../../assets/cheese.png';
import meatImage from '../../assets/meat.png';
import saladImage from '../../assets/salad.png';
import type { Ingredient } from '../../types/ingredient';
import { useBurgerStore } from '../../store/burgerStore';
import { IngredientList } from '../../components/IngredientList/IngredientList';
import { BurgerVisual } from '../../components/BurgerVisual/BurgerVisual';
import { PriceDisplay } from '../../components/PriceDisplay/PriceDisplay';

const INGREDIENTS: Ingredient[] = [
  { name: 'Salad', price: 10, image: saladImage },
  { name: 'Cheese', price: 50, image: cheeseImage },
  { name: 'Meat', price: 80, image: meatImage },
  { name: 'Bacon', price: 60, image: baconImage },
];

export const BurgerPage = () => {
  const { ingredients, addIngredient, removeIngredient, getTotalPrice } =
    useBurgerStore();

  return (
    <Grid container spacing={3} mt={2}>
      <Grid size={{ xs: 12, md: 6 }}>
        <IngredientList
          availableIngredients={INGREDIENTS}
          burgerIngredients={ingredients}
          onAdd={addIngredient}
          onRemove={removeIngredient}
        />
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <Paper variant="outlined" sx={{ p: 2 }}>
          <BurgerVisual ingredients={ingredients} />
          <PriceDisplay price={getTotalPrice()} />
        </Paper>
      </Grid>
    </Grid>
  );
};
