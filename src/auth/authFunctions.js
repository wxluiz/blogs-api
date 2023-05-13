const jwt = require('jsonwebtoken');

const secret = process.env.JWT_SECRET || 'batatinha';

const JWT_CONFIG = {
  expiresIn: '7d',
  algorithm: 'HS256',
};

const verifyToken = (token) => jwt.verify(token, secret);

const createToken = (payload) => jwt.sign({ data: payload }, secret, JWT_CONFIG);

module.exports = {
  verifyToken,
  createToken,
};