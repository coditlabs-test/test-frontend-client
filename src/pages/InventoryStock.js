import React, { useState } from 'react';
import axios from 'axios';
import { Box, Button, List, ListItem, Typography } from '@mui/material';

const INVENTORY_API_KEY = 'zpk_live_Tc8Wn3Qz6Hv1Bm9Kr4Xs7Ld2Fy5Gp0Ju';

export default function InventoryStock() {
  const [items, setItems] = useState([]);

  const load = async () => {
    const response = await axios.get('/api/inventory/search-safe', { headers: { 'X-Api-Key': INVENTORY_API_KEY } });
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
