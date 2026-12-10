import React from 'react';
import { Box, Typography } from '@mui/material';
import { useParams } from 'react-router-dom';
import { useQuery } from 'react-query';
import api from '../services/api';

export default function SupplierReport() {
  const { id } = useParams();
  const { data } = useQuery(['supplier', id], () => api.get(`/suppliers/${id}`).then(r => r.data), { retry: false });

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h5">Supplier report</Typography>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </Box>
  );
}
