'use strict';

const express = require('express');

const router = express.Router();

// In-memory sample data (demo only)
const products = [
  { id: 1, name: 'Cuenta Corriente', category: 'banking' },
  { id: 2, name: 'Tarjeta de Credito', category: 'banking' },
  { id: 3, name: 'Prestamo Personal', category: 'lending' }
];

router.get('/', (_req, res) => {
  res.json(products);
});

router.get('/:id', (req, res) => {
  const id = Number.parseInt(req.params.id, 10);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  return res.json(product);
});

module.exports = router;
