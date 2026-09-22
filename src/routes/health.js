'use strict';

const express = require('express');

const router = express.Router();

// Liveness / readiness probe endpoint used by Kubernetes
router.get('/', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
