'use strict';

const test = require('node:test');
const assert = require('node:assert');
const request = require('supertest');
const { createApp } = require('../src/app');

const app = createApp();

test('GET /health returns 200 and status ok', async () => {
  const res = await request(app).get('/health');
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.status, 'ok');
});

test('GET /api/products returns a list', async () => {
  const res = await request(app).get('/api/products');
  assert.strictEqual(res.status, 200);
  assert.ok(Array.isArray(res.body));
  assert.ok(res.body.length > 0);
});

test('GET /api/products/:id returns a single product', async () => {
  const res = await request(app).get('/api/products/1');
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.id, 1);
});

test('GET /api/products/:id returns 404 for unknown id', async () => {
  const res = await request(app).get('/api/products/999');
  assert.strictEqual(res.status, 404);
});

test('GET unknown route returns 404', async () => {
  const res = await request(app).get('/does-not-exist');
  assert.strictEqual(res.status, 404);
});
