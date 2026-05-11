import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import DeleteIcon from '@mui/icons-material/Delete';
import type { Ingredient } from '../../types/ingredient';

type Props = {
  ingredient: Ingredient;
  count: number;
  onAdd: () => void;
  onRemove: () => void;
};

export const IngredientItem = ({ ingredient, count, onAdd, onRemove }: Props) => {
  return (
    <Box
      display="flex"
      alignItems="center"
      gap={2}
      mb={1}
      p={1}
      sx={{ borderBottom: '1px solid #eee' }}
    >
      <Button
        onClick={onAdd}
        sx={{ p: 0, minWidth: 'auto' }}
        title={`Add ${ingredient.name}`}
      >
        <Box
          component="img"
          src={ingredient.image}
          alt={ingredient.name}
          sx={{ width: 60, height: 60, objectFit: 'cover', borderRadius: 1 }}
        />
      </Button>

      <Typography sx={{ flex: 1, fontWeight: 500 }}>
        {ingredient.name}
      </Typography>

      <Typography sx={{ minWidth: 40 }}>x{count}</Typography>

      <IconButton
        onClick={onRemove}
        disabled={count === 0}
        color="error"
        size="small"
        aria-label={`Remove ${ingredient.name}`}
      >
        <DeleteIcon />
      </IconButton>
    </Box>
  );
};
