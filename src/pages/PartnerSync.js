import React, { useState } from 'react';
import { Box, Button, Typography } from '@mui/material';

export default function PartnerSync() {
  const [status, setStatus] = useState('');

  const sync = async () => {
    const response = await fetch('/api/partner/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Api-Key': process.env.REACT_APP_PARTNER_API_KEY },
      body: JSON.stringify({ batch: 'all' })
    });
    setStatus(response.ok ? 'Synced' : 'Sync failed');
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h5">Partner sync</Typography>
      <Button variant="contained" onClick={sync}>Sync now</Button>
      <Typography>{status}</Typography>
    </Box>
  );
}
