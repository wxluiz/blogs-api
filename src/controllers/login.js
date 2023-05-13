const UserService = require('../services/userService');
const { createToken } = require('../auth/authFunctions');

const isBodyValid = (email, password) => email && password;

const login = async (req, res) => {
    const { email, password } = req.body;

    if (!isBodyValid(email, password)) {
      return res.status(400).json({ message: 'Some required fields are missing' });
    }

    const user = await UserService.getByEmail(email);

    if (!user || user.password !== password) {
      return res.status(400).json({
        message: 'Invalid fields',
      });
    }

    const token = createToken({ userId: user.id });

    return res.status(200).json({ token });
};

module.exports = {
  login,
};