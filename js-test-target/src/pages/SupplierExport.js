import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import { useParams } from 'react-router-dom';
import api from '../services/api';

export default function SupplierExport() {
  const { id } = useParams();
  const [data, setData] = useState('');
  api.get(`/suppliers/${id}/export`).then(r => setData(r.data));

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h5">Supplier export</Typography>
      <pre>{data}</pre>
    </Box>
  );
}
