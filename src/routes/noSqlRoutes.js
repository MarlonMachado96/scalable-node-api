const express = require('express');
const noSqlController = require('../controllers/noSqlController');

const router = express.Router();

/**
 * @openapi
 * /api/cars:
 *   get:
 *     tags:
 *       - Cars
 *     summary: Lista carros
 *     responses:
 *       200:
 *         description: Lista de carros
 */
router.get('/cars', noSqlController.listCars);
router.post('/cars', noSqlController.createCar);
router.get('/cars/:id', noSqlController.getCar);
router.put('/cars/:id', noSqlController.updateCar);
router.delete('/cars/:id', noSqlController.deleteCar);

/**
 * @openapi
 * /api/motos:
 *   get:
 *     tags:
 *       - Motos
 *     summary: Lista motos
 *     responses:
 *       200:
 *         description: Lista de motos
 */
router.get('/motos', noSqlController.listMotos);
router.post('/motos', noSqlController.createMoto);
router.get('/motos/:id', noSqlController.getMoto);
router.put('/motos/:id', noSqlController.updateMoto);
router.delete('/motos/:id', noSqlController.deleteMoto);

/**
 * @openapi
 * /api/brands:
 *   get:
 *     tags:
 *       - ClothingBrands
 *     summary: Lista marcas de roupa
 *     responses:
 *       200:
 *         description: Lista de marcas
 */
router.get('/brands', noSqlController.listBrands);
router.post('/brands', noSqlController.createBrand);
router.get('/brands/:id', noSqlController.getBrand);
router.put('/brands/:id', noSqlController.updateBrand);
router.delete('/brands/:id', noSqlController.deleteBrand);

module.exports = router;
