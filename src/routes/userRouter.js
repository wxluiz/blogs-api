const express = require('express');
const userController = require('../controllers/userController');
const { userValidation } = require('../validations/validateUser');
const { validateJWT } = require('../auth/validateJWT');

const router = express.Router();

router.get('/', validateJWT, userController.getAllUsers);
router.get('/:id', validateJWT, userController.getById);

router.post('/', userValidation, userController.createUser);

router.delete('/me', validateJWT, userController.deleteUser);

module.exports = router;