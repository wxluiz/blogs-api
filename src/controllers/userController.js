const UserService = require('../services/userService');

const error500Message = 'Algo deu errado';

const createUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Some required fields are missing' });
    } 
    const newUser = await UserService.createUser(email, password);

    return res.status(201).json(newUser);
  } catch (error) {
    return res.status(500).json({ message: error500Message });
  }
};

module.exports = {
  createUser,
};