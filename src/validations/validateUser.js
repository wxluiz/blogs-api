const { schemaName, schemaEmail, schemaPassword } = require('./schema');

const userValidation = (req, res, next) => {
    const { displayName, email, password } = req.body;
    const errorName = schemaName.validate(displayName);
    const errorEmail = schemaEmail.validate(email);
    const errorPassw = schemaPassword.validate(password);
  if (errorName.error) {
    console.log(errorName.error);
    return res.status(400).json({ 
      message: '"displayName" length must be at least 8 characters long' });
    }
  if (errorEmail.error) {
    return res.status(400).json({
      message: '"email" must be a valid email' });
  }
  if (errorPassw.error) {
    return res.status(400).json({
      message: '"password" length must be at least 6 characters long' });
  }
  next();
};

module.exports = { userValidation };