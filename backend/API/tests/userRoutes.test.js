import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../src/app.js';
import { resetMemoryUsers } from '../src/config/database.js';

const agent = request(app);

test.beforeEach(() => {
  resetMemoryUsers();
});

test('GET /health returns server status', async () => {
  const response = await agent.get('/health');
  assert.equal(response.status, 200);
  assert.equal(response.body.status, 'ok');
});

test('POST /api/users rejects invalid user payload', async () => {
  const response = await agent.post('/api/users').send({});
  assert.equal(response.status, 400);
  assert.equal(response.body.message.includes('Nome'), true);
});

test('GET /api/users returns array', async () => {
  const response = await agent.get('/api/users');
  assert.equal(response.status, 200);
  assert.ok(Array.isArray(response.body));
});

test('POST /api/users creates a user', async () => {
  const response = await agent.post('/api/users').send({
    name: 'Ana Souza',
    email: 'ana@email.com',
    phone: '11999999999',
    age: 28,
  });

  assert.equal(response.status, 201);
  assert.equal(response.body.name, 'Ana Souza');
  assert.equal(response.body.email, 'ana@email.com');
});
