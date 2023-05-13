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

module.exports = {
  createUser,
};