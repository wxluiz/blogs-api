const { User } = require('../models');

const getByEmail = async (email) => {
  const user = await User.findOne({ where: { email } });

  return user;
};

const createUser = async (displayName, email, password, image) => {
  const existingUser = await User.findOne({ where: { email } });

  if (existingUser) return { type: 'EMAIL_ALREADY_IN_USE' };
  const newUser = await User.create({ displayName, email, password, image });

  return newUser;
};

module.exports = {
  getByEmail,
  createUser,
};