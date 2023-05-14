const express = require('express');
const { validateJWT } = require('../auth/validateJWT');
const categoryController = require('../controllers/categoryController');

const router = express.Router();

router.post('/', validateJWT, categoryController.createCategory);

module.exports = router;