const PostService = require('../services/postService');

const getAllPosts = async (_req, res) => {
  const posts = await PostService.getAllPosts();

  return res.status(200).json(posts);
};

module.exports = {
  getAllPosts,
};