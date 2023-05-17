const { User } = require('../models');

const getByEmail = async (email) => {
  const user = await User.findOne({ where: { email } });

  return user;
};

const getById = async (id) => {
  const user = await User.findOne({ where: { id } });

  return user;
};

const createUser = async (displayName, email, password, image) => {
  const existingUser = await User.findOne({ where: { email } });

  if (existingUser) return { type: 'EMAIL_ALREADY_IN_USE' };
  const newUser = await User.create({ displayName, email, password, image });

  return newUser;
};

const getAllUsers = async () => {
  const users = await User.findAll();

  return users;
}; 

const deleteUser = async (id) => {
  const user = await User.destroy({ where: { id } });

  return user;
};

module.exports = {
  getAllUsers,
  getById,
  getByEmail,
  createUser,
  deleteUser,
};