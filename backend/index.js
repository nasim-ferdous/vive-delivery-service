const express = require('express');
const cors = require('cors');
const { randomUUID } = require('crypto');

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const orders = [];

app.get('/', (req, res) => {
  res.json({ message: 'Vive Delivery Service API is running' });
});

app.post('/api/orders', (req, res) => {
  const {
    senderName,
    senderPhone,
    senderEmail,
    pickupAddress,
    recipientName,
    recipientPhone,
    deliveryAddress,
    packageType,
    weight,
    value,
    pickupDate,
    instructions,
    name,
    phone,
    address
  } = req.body;

  const orderName = senderName || name;
  const orderPhone = senderPhone || phone;
  const orderAddress = pickupAddress || address;
  const orderPackage = packageType;

  if (!orderName || !orderPhone || !orderAddress || !orderPackage) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const order = {
    id: randomUUID().slice(0, 8),
    senderName: orderName,
    senderPhone: orderPhone,
    senderEmail: senderEmail || null,
    pickupAddress: orderAddress,
    recipientName: recipientName || 'Unknown recipient',
    recipientPhone: recipientPhone || null,
    deliveryAddress: deliveryAddress || null,
    packageType: orderPackage,
    weight: weight || null,
    declaredValue: value || null,
    pickupDate: pickupDate || null,
    instructions: instructions || null,
    status: 'Pending pickup',
    createdAt: new Date().toISOString()
  };

  orders.push(order);
  res.status(201).json(order);
});

app.get('/api/tracking/:id', (req, res) => {
  const order = orders.find((item) => item.id === req.params.id);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }

  return res.json({ id: order.id, status: order.status, name: order.name, packageType: order.packageType });
});

app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});
