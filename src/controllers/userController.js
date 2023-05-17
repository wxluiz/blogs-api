const { createToken } = require('../auth/authFunctions');
const UserService = require('../services/userService');

const error500Message = 'Algo deu errado';

const createUser = async (req, res) => {
  try {
    const { displayName, email, password, image } = req.body;

    const newUser = await UserService.createUser(displayName, email, password, image);

    if (newUser.type) {
      return res.status(409).json({
      message: 'User already registered',
    }); 
}

  const token = createToken({ userId: newUser.id });

    return res.status(201).json({ token });
  } catch (error) {
    return res.status(500).json({ message: error500Message });
  }
};

const getAllUsers = async (_req, res) => {
  const users = await UserService.getAllUsers();

  const usersWithoutPassw = users.map((user) => {
    const { password, ...otherValues } = user.dataValues;

    return otherValues;
  });

  return res.status(200).json(usersWithoutPassw);
};

const getById = async (req, res) => {
  const { id } = req.params;

  const user = await UserService.getById(id);
  console.log(user);

  if (!user) return res.status(404).json({ message: 'User does not exist' });

  const { password, ...otherValues } = user.dataValues;

  return res.status(200).json(otherValues);
};

const deleteUser = async (req, res) => {
  const { id } = req.user.dataValues;

  await UserService.deleteUser(id);

  return res.status(204).json();
};

module.exports = {
  getAllUsers,
  createUser,
  getById,
  deleteUser,
};