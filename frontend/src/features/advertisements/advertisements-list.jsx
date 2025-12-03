import React from 'react';
import { Grid, Container, Typography, Box } from '@mui/material';
import { AdvertisementCard } from './advertisement-card';

export const AdvertisementsList = ({ advertisements }) => {
  return (
    <Box>
      {/* <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Найдено {advertisements.length} объявлений
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Отсортировано по выгоде
        </Typography>
      </Box> */}

      {advertisements.map((advertisement, index) => (
        <AdvertisementCard advertisement={advertisement} />
      ))}
    </Box>
  );
};