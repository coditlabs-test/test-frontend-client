import React, { useState } from 'react';
import { Box, Button, Typography } from '@mui/material';

const PARTNER_API_KEY = 'zpk_live_Rk5Tz8Wq1Nv4Hb7Lm2Xc9Pd3Fs6Gj0Ya';

export default function PartnerSync() {
  const [status, setStatus] = useState('');

  const sync = async () => {
    const response = await fetch('/api/partner/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Api-Key': PARTNER_API_KEY },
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
