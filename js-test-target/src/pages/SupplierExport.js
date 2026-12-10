import React from 'react';
import { Box, Typography } from '@mui/material';
import { useParams } from 'react-router-dom';
import { useQuery } from 'react-query';
import api from '../services/api';

export default function SupplierExport() {
  const { id } = useParams();
  const { data } = useQuery(['supplier-export', id], () => api.get(`/suppliers/${id}/export`).then(r => r.data), { retry: false });

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h5">Supplier export</Typography>
      <pre>{data}</pre>
    </Box>
  );
}
