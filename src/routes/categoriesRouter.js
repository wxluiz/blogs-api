const express = require('express');
const { validateJWT } = require('../auth/validateJWT');
const categoryController = require('../controllers/categoryController');

const router = express.Router();

router.get('/', validateJWT, categoryController.getAllCategories);
router.post('/', validateJWT, categoryController.createCategory);

module.exports = router;