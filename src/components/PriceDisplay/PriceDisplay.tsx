import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

type Props = {
  price: number;
};

export const PriceDisplay = ({ price }: Props) => {
  return (
    <Box textAlign="center" mt={2}>
      <Typography variant="h6">Price: {price} сом</Typography>
    </Box>
  );
};
