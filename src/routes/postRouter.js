const express = require('express');
const { validateJWT } = require('../auth/validateJWT');
const postController = require('../controllers/postConstroller');

const router = express.Router();

router.get('/', validateJWT, postController.getAllPosts);

module.exports = router;