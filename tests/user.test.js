const request = require('supertest');
const app = require('../src/app');
const { connectMongo, closeMongo } = require('../src/models/nosql');
const { connectSql, disconnectSql } = require('../src/models/sql');

let token;

beforeAll(async () => {
  process.env.NODE_ENV = 'test';
  process.env.JWT_SECRET = 'testsecret';
  await connectMongo();
  await connectSql();

  await request(app).post('/api/auth/register').send({
    name: 'Admin',
    email: 'admin@example.com',
    password: 'admin123',
  });

  const loginResponse = await request(app).post('/api/auth/login').send({
    email: 'admin@example.com',
    password: 'admin123',
  });
  token = loginResponse.body.token;
});

afterAll(async () => {
  await closeMongo();
  await disconnectSql();
});

test('CRUD de usuários', async () => {
  const create = await request(app)
    .post('/api/users')
    .set('Authorization', `Bearer ${token}`)
    .send({ name: 'User Test', email: 'user@example.com', password: 'user123' });
  expect(create.statusCode).toBe(201);

  const list = await request(app)
    .get('/api/users')
    .set('Authorization', `Bearer ${token}`);
  expect(list.statusCode).toBe(200);
  expect(list.body.length).toBeGreaterThanOrEqual(2);

  const userId = create.body.id;
  const update = await request(app)
    .put(`/api/users/${userId}`)
    .set('Authorization', `Bearer ${token}`)
    .send({ name: 'User Updated' });
  expect(update.statusCode).toBe(200);
  expect(update.body.name).toBe('User Updated');

  const remove = await request(app)
    .delete(`/api/users/${userId}`)
    .set('Authorization', `Bearer ${token}`);
  expect(remove.statusCode).toBe(204);
});
