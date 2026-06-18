const { User } = require('../models/sql');

const list = async (req, res) => {
  const users = await User.findAll({ attributes: ['id', 'name', 'email'] });
  res.json(users);
};

const getById = async (req, res) => {
  const user = await User.findByPk(req.params.id, { attributes: ['id', 'name', 'email'] });
  if (!user) return res.status(404).json({ message: 'Usuário não encontrado' });
  res.json(user);
};

const create = async (req, res) => {
  const { name, email, password } = req.body;
  const user = await User.create({ name, email, password });
  res.status(201).json({ id: user.id, name: user.name, email: user.email });
};

const update = async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) return res.status(404).json({ message: 'Usuário não encontrado' });
  await user.update(req.body);
  res.json({ id: user.id, name: user.name, email: user.email });
};

const remove = async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) return res.status(404).json({ message: 'Usuário não encontrado' });
  await user.destroy();
  res.status(204).send();
};

module.exports = { list, getById, create, update, remove };
