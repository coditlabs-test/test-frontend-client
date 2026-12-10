import React from 'react';
import { Box, List, ListItem, Typography } from '@mui/material';
import { useParams } from 'react-router-dom';
import { useQuery } from 'react-query';
import api from '../services/api';

export default function InventorySearch() {
  const { q } = useParams();
  const { data = [] } = useQuery(['inventory-search', q], () => api.get('/inventory/search', { params: { q } }).then(r => r.data), { retry: false });

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h5">Inventory search</Typography>
      <List>{data.map((item, i) => <ListItem key={i}>{item.product_name}</ListItem>)}</List>
    </Box>
  );
}
