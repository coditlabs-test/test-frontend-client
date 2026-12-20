import axios from 'axios';

// Case 1: no check here; the backend checks the format
export const addDistributor = (ref) => axios.post('/api/suppliers/distributors', { ref });

// Case 2: format checked here, sent with axios
export function addPharmacist(ref) {
  if (!/^[2-9][0-9]{11}$/.test(ref)) throw new Error('Invalid value');
  return axios.post('/api/suppliers/pharmacists', { ref });
}

// Case 3: format checked here, sent with fetch
export function addDispatch(ref) {
  if (!/^(\+91)?[6-9][0-9]{9}$/.test(ref)) throw new Error('Invalid value');
  return fetch('/api/suppliers/dispatch', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ref }) });
}
