import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import { useParams } from 'react-router-dom';
import api from '../services/api';

export default function ProductLookup() {
  const { name } = useParams();
  const [data, setData] = useState(null);
  api.get(`/inventory/lookup/${name}`).then(r => setData(r.data));

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h5">Product lookup</Typography>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </Box>
  );
}
