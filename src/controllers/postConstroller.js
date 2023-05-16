const PostService = require('../services/postService');

const getAllPosts = async (_req, res) => {
  const posts = await PostService.getAllPosts();

  return res.status(200).json(posts);
};

const createPost = async (req, res) => {
  const { title, content, categoryIds } = req.body;
  const { id: userId } = req.user.dataValues;

  if (!title || !content || !categoryIds) {
  return res.status(400).json({
    message: 'Some required fields are missing',
    });
  }

  const newPost = await PostService.createPost(title, content, categoryIds, userId);
  
  if (newPost.type) {
  return res.status(400).json({
    message: 'one or more "categoryIds" not found',
    });
  }

  return res.status(201).json(newPost);
};

const getPostById = async (req, res) => {
  const { id } = req.params;

  const post = await PostService.getPostById(id);

  if (post.type) return res.status(404).json({ message: 'Post does not exist' });

  return res.status(200).json(post);
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
};