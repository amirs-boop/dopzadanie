import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import { IngredientItem } from '../IngredientItem/IngredientItem';
import type { Ingredient, BurgerIngredient } from '../../types/ingredient';

type Props = {
  availableIngredients: Ingredient[];
  burgerIngredients: BurgerIngredient[];
  onAdd: (name: string) => void;
  onRemove: (name: string) => void;
};

export const IngredientList = ({
  availableIngredients,
  burgerIngredients,
  onAdd,
  onRemove,
}: Props) => {
  return (
    <Paper variant="outlined" sx={{ p: 2 }}>
      <Typography variant="h6" gutterBottom>
        Ingredients
      </Typography>
      <Box>
        {availableIngredients.map((ingredient) => {
          const burgerIng = burgerIngredients.find(
            (b) => b.name === ingredient.name
          );
          return (
            <IngredientItem
              key={ingredient.name}
              ingredient={ingredient}
              count={burgerIng?.count ?? 0}
              onAdd={() => onAdd(ingredient.name)}
              onRemove={() => onRemove(ingredient.name)}
            />
          );
        })}
      </Box>
    </Paper>
  );
};
