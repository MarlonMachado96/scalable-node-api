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
    email: 'admin2@example.com',
    password: 'admin123',
  });

  const loginResponse = await request(app).post('/api/auth/login').send({
    email: 'admin2@example.com',
    password: 'admin123',
  });
  token = loginResponse.body.token;
});

afterAll(async () => {
  await closeMongo();
  await disconnectSql();
});

test('CRUD carro, moto e marca de roupa', async () => {
  const car = await request(app)
    .post('/api/cars')
    .set('Authorization', `Bearer ${token}`)
    .send({ model: 'Model S', brand: 'Tesla', year: 2024 });
  expect(car.statusCode).toBe(201);

  const moto = await request(app)
    .post('/api/motos')
    .set('Authorization', `Bearer ${token}`)
    .send({ model: 'Ninja', brand: 'Kawasaki', displacement: 650 });
  expect(moto.statusCode).toBe(201);

  const brand = await request(app)
    .post('/api/brands')
    .set('Authorization', `Bearer ${token}`)
    .send({ name: 'Zara', country: 'Spain' });
  expect(brand.statusCode).toBe(201);

  const cars = await request(app)
    .get('/api/cars')
    .set('Authorization', `Bearer ${token}`);
  expect(cars.statusCode).toBe(200);
  expect(cars.body.length).toBeGreaterThanOrEqual(1);

  const motos = await request(app)
    .get('/api/motos')
    .set('Authorization', `Bearer ${token}`);
  expect(motos.statusCode).toBe(200);
  expect(motos.body.length).toBeGreaterThanOrEqual(1);

  const brands = await request(app)
    .get('/api/brands')
    .set('Authorization', `Bearer ${token}`);
  expect(brands.statusCode).toBe(200);
  expect(brands.body.length).toBeGreaterThanOrEqual(1);

  const carId = car.body._id;
  const motoId = moto.body._id;
  const brandId = brand.body._id;

  const updateCar = await request(app)
    .put(`/api/cars/${carId}`)
    .set('Authorization', `Bearer ${token}`)
    .send({ year: 2025 });
  expect(updateCar.statusCode).toBe(200);

  const updateMoto = await request(app)
    .put(`/api/motos/${motoId}`)
    .set('Authorization', `Bearer ${token}`)
    .send({ displacement: 700 });
  expect(updateMoto.statusCode).toBe(200);

  const updateBrand = await request(app)
    .put(`/api/brands/${brandId}`)
    .set('Authorization', `Bearer ${token}`)
    .send({ country: 'USA' });
  expect(updateBrand.statusCode).toBe(200);

  const deleteCar = await request(app)
    .delete(`/api/cars/${carId}`)
    .set('Authorization', `Bearer ${token}`);
  expect(deleteCar.statusCode).toBe(204);

  const deleteMoto = await request(app)
    .delete(`/api/motos/${motoId}`)
    .set('Authorization', `Bearer ${token}`);
  expect(deleteMoto.statusCode).toBe(204);

  const deleteBrand = await request(app)
    .delete(`/api/brands/${brandId}`)
    .set('Authorization', `Bearer ${token}`);
  expect(deleteBrand.statusCode).toBe(204);
});
