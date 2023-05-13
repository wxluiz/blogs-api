const Joi = require('joi');

const schemaName = Joi.string().min(8).required();
const schemaEmail = Joi.string().email().required();
const schemaPassword = Joi.string().min(6).required();

module.exports = {
  schemaName,
  schemaEmail,
  schemaPassword,
};