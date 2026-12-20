import React, { useState } from 'react';
import { Button, TextField } from '@mui/material';
import axios from 'axios';

// Case 4: only the labels say what is entered; the code calls the values field1, field2, field3
export default function PartnerForm() {
  const [form, setForm] = useState({ field1: '', field2: '', field3: '' });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div>
      <TextField label="Enter PAN" value={form.field1} onChange={set('field1')} />
      <TextField label="Enter Aadhaar number" value={form.field2} onChange={set('field2')} />
      <TextField label="Enter mobile number" value={form.field3} onChange={set('field3')} />
      <Button onClick={() => axios.post('/api/suppliers/partner-form', form)}>Submit</Button>
    </div>
  );
}
