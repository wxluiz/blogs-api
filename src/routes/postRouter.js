const express = require('express');
const { validateJWT } = require('../auth/validateJWT');
const postController = require('../controllers/postConstroller');

const router = express.Router();

router.get('/', validateJWT, postController.getAllPosts);
router.get('/search', validateJWT, postController.searchPost);
router.get('/:id', validateJWT, postController.getPostById);

router.post('/', validateJWT, postController.createPost);

router.put('/:id', validateJWT, postController.updatePost);

router.delete('/:id', validateJWT, postController.deletePost);

module.exports = router;