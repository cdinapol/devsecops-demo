'use strict';

const express = require('express');
const healthRouter = require('./routes/health');
const productsRouter = require('./routes/products');

function createApp() {
  const app = express();

  app.use(express.json());

  // Basic request logging middleware
  app.use((req, _res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    next();
  });

  app.get('/', (_req, res) => {
    res.json({
      service: 'devsecops-demo',
      message: 'DevSecOps demo API running',
      version: process.env.APP_VERSION || 'dev',
      docs: ['/health', '/api/products']
    });
  });

  app.use('/health', healthRouter);
  app.use('/api/products', productsRouter);

  // 404 handler
  app.use((_req, res) => {
    res.status(404).json({ error: 'Not found' });
  });

  return app;
}

module.exports = { createApp };
