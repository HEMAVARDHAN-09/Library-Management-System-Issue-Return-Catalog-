const express = require('express');
const products = require('./node_modules/product');
const app = express();
const port = process.env.PORT || 3000;

app.disable('x-powered-by');
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Welcome to the Server!');
});

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'library-management-system-api',
  });
});

app.get('/products', (req, res) => {
  res.json(products);
});

app.get('/profile', (req, res) => {
  res.json({
    name: 'Hemavardhan',
    batch: 'CSE-AIML',
  });
});

app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found',
    path: req.originalUrl,
  });
});

app.listen(port, () => {
  console.log(`Library Management System API is running on port ${port}`);
});
