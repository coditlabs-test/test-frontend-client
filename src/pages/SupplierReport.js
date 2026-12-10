import React, { useState } from 'react';
import { Box, TextField, Typography } from '@mui/material';
import api from '../services/api';

export default function SupplierReport() {
  const [data, setData] = useState('');

  const run = async (event) => {
    const id = event.target.value;
    const response = await api.get(`/suppliers/${id}/report`);
    setData(response.data);
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h5">Supplier report</Typography>
      <TextField label="Supplier" onChange={run} />
      <pre>{data}</pre>
    </Box>
  );
}
