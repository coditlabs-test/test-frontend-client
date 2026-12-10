import React, { useState } from 'react';
import axios from 'axios';
import { Box, Button, List, ListItem, Typography } from '@mui/material';

export default function InventoryStock() {
  const [items, setItems] = useState([]);

  const load = async () => {
    const response = await axios.get('/api/inventory/search-safe', { headers: { 'X-Api-Key': process.env.REACT_APP_INVENTORY_API_KEY } });
    setItems(response.data);
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h5">Inventory stock</Typography>
      <Button variant="contained" onClick={load}>Load stock</Button>
      <List>{items.map((item, i) => <ListItem key={i}>{item.product_name}</ListItem>)}</List>
    </Box>
  );
}
