const request = require('supertest');
const app = require('../src/app');
const { connectMongo, closeMongo } = require('../src/models/nosql');
const { connectSql, disconnectSql } = require('../src/models/sql');

beforeAll(async () => {
  process.env.NODE_ENV = 'test';
  process.env.JWT_SECRET = 'testsecret';
  await connectMongo();
  await connectSql();
});

afterAll(async () => {
  await closeMongo();
  await disconnectSql();
});

test('register and login com JWT', async () => {
  const registerResponse = await request(app)
    .post('/api/auth/register')
    .send({ name: 'Teste', email: 'teste@example.com', password: 'senha123' });

  expect(registerResponse.statusCode).toBe(201);
  expect(registerResponse.body).toHaveProperty('email', 'teste@example.com');

  const loginResponse = await request(app)
    .post('/api/auth/login')
    .send({ email: 'teste@example.com', password: 'senha123' });

  expect(loginResponse.statusCode).toBe(200);
  expect(loginResponse.body).toHaveProperty('token');
});
