import React from 'react';
import { Box, Typography } from '@mui/material';
import { useParams } from 'react-router-dom';
import { useQuery } from 'react-query';
import api from '../services/api';

export default function ProductLookup() {
  const { name } = useParams();
  const { data } = useQuery(['product-lookup', name], () => api.get(`/inventory/lookup/${name}`).then(r => r.data), { retry: false });

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h5">Product lookup</Typography>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </Box>
  );
}
