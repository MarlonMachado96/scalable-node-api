const mongoose = require('mongoose');
let mongoServer;
let MongoMemoryServer;

if (process.env.NODE_ENV === 'test') {
  ({ MongoMemoryServer } = require('mongodb-memory-server'));
}

const carSchema = new mongoose.Schema({
  model: { type: String, required: true },
  brand: { type: String, required: true },
  year: { type: Number, required: true },
});
const motoSchema = new mongoose.Schema({
  model: { type: String, required: true },
  brand: { type: String, required: true },
  displacement: { type: Number, required: true },
});
const clothingBrandSchema = new mongoose.Schema({
  name: { type: String, required: true },
  country: { type: String, required: true },
});

const connectMongo = async () => {
  if (process.env.NODE_ENV === 'test') {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri(), { dbName: 'test' });
  } else {
    await mongoose.connect(process.env.MONGO_URI, { dbName: 'atividade_p1' });
  }
};

const closeMongo = async () => {
  await mongoose.disconnect();
  if (mongoServer) await mongoServer.stop();
};

const Car = mongoose.model('Car', carSchema);
const Moto = mongoose.model('Moto', motoSchema);
const ClothingBrand = mongoose.model('ClothingBrand', clothingBrandSchema);

module.exports = { connectMongo, closeMongo, Car, Moto, ClothingBrand };
