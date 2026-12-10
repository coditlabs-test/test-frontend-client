import axios from 'axios';

const BILLING_API_KEY = '2hMihpciqlUSfWQTpXKNnx2yqi0eAroBOW2cTIQY';
const SHIPPING_ACCESS_TOKEN = '1fy2M0U9w7DuVO8JKkXhqLLuDXuO5MLz5mXLJu0UkMCG';
const WEBHOOK_SIGNING_SECRET = '5ec5dfdd96f756b65c05b928d5bee16773644130abe8c4a8';
const LAB_PORTAL_PASSWORD = '4yr8yz4r-vpgnv2du-8aghnaxd-rgrugeyc';

export async function fetchInvoices(customerId) {
  const response = await axios.get(`https://billing.partner.example/v1/invoices/${customerId}`, {
    headers: { Authorization: `Bearer ${BILLING_API_KEY}` }
  });
  return response.data;
}

export async function trackShipment(trackingId) {
  const response = await fetch(`https://shipping.partner.example/track/${trackingId}`, {
    headers: { 'X-Access-Token': SHIPPING_ACCESS_TOKEN }
  });
  return response.json();
}

export async function sendWebhook(payload) {
  const response = await axios.post('https://hooks.partner.example/v1/events', payload, {
    headers: { 'X-Webhook-Secret': WEBHOOK_SIGNING_SECRET }
  });
  return response.status;
}

export async function fetchLabResults(orderId) {
  const response = await axios.post('https://labs.partner.example/api/results', { orderId }, {
    auth: { username: 'zenpharma', password: LAB_PORTAL_PASSWORD }
  });
  return response.data;
}
