const express = require('express');
const { login } = require('./controllers/login');
const { userValidation } = require('./validations/validateUser');
const userController = require('./controllers/userController');
const { validateJWT } = require('./auth/validateJWT');

// ...

const app = express();

// não remova ou mova esse endpoint
app.get('/', (_request, response) => {
  response.send();
});

app.use(express.json());

app.get('/user', validateJWT, userController.getAllUsers);
app.get('/user/:id', validateJWT, userController.getById);

app.post('/login', login);
app.post('/user', userValidation, userController.createUser);

// ...

// É importante exportar a constante `app`,
// para que possa ser utilizada pelo arquivo `src/server.js`
module.exports = app;
