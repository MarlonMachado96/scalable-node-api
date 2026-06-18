const { Car, Moto, ClothingBrand } = require('../models/nosql');

const buildResponse = (item) => item ? item.toJSON() : null;

const listCars = async (req, res) => res.json(await Car.find());
const createCar = async (req, res) => {
  const car = await Car.create(req.body);
  res.status(201).json(buildResponse(car));
};
const getCar = async (req, res) => {
  const car = await Car.findById(req.params.id);
  if (!car) return res.status(404).json({ message: 'Carro não encontrado' });
  res.json(buildResponse(car));
};
const updateCar = async (req, res) => {
  const car = await Car.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!car) return res.status(404).json({ message: 'Carro não encontrado' });
  res.json(buildResponse(car));
};
const deleteCar = async (req, res) => {
  await Car.findByIdAndDelete(req.params.id);
  res.status(204).send();
};

const listMotos = async (req, res) => res.json(await Moto.find());
const createMoto = async (req, res) => {
  const moto = await Moto.create(req.body);
  res.status(201).json(buildResponse(moto));
};
const getMoto = async (req, res) => {
  const moto = await Moto.findById(req.params.id);
  if (!moto) return res.status(404).json({ message: 'Moto não encontrada' });
  res.json(buildResponse(moto));
};
const updateMoto = async (req, res) => {
  const moto = await Moto.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!moto) return res.status(404).json({ message: 'Moto não encontrada' });
  res.json(buildResponse(moto));
};
const deleteMoto = async (req, res) => {
  await Moto.findByIdAndDelete(req.params.id);
  res.status(204).send();
};

const listBrands = async (req, res) => res.json(await ClothingBrand.find());
const createBrand = async (req, res) => {
  const brand = await ClothingBrand.create(req.body);
  res.status(201).json(buildResponse(brand));
};
const getBrand = async (req, res) => {
  const brand = await ClothingBrand.findById(req.params.id);
  if (!brand) return res.status(404).json({ message: 'Marca não encontrada' });
  res.json(buildResponse(brand));
};
const updateBrand = async (req, res) => {
  const brand = await ClothingBrand.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!brand) return res.status(404).json({ message: 'Marca não encontrada' });
  res.json(buildResponse(brand));
};
const deleteBrand = async (req, res) => {
  await ClothingBrand.findByIdAndDelete(req.params.id);
  res.status(204).send();
};

module.exports = {
  listCars,
  createCar,
  getCar,
  updateCar,
  deleteCar,
  listMotos,
  createMoto,
  getMoto,
  updateMoto,
  deleteMoto,
  listBrands,
  createBrand,
  getBrand,
  updateBrand,
  deleteBrand,
};
