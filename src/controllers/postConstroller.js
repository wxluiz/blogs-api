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

const updatePost = async (req, res) => {
  const { id } = req.params;
  const { id: userId } = req.user.dataValues;
  const { title, content } = req.body;

  if (Number(id) !== Number(userId)) {
  return res.status(401).json({
    message: 'Unauthorized user',
  }); 
}

  if (!title || !content) {
  return res.status(400).json({
    message: 'Some required fields are missing',
  }); 
}

  await PostService.updatePost(id, title, content);

  const updatedPost = await PostService.getPostById(id);

  return res.status(200).json(updatedPost);
};

const deletePost = async (req, res) => {
  const { id } = req.params;
  const { id: idUser } = req.user.dataValues;

  const postExist = await PostService.getPostById(id);
  
  if (postExist.type) {
  return res.status(404).json({
    message: 'Post does not exist',
    }); 
} 
  
  if (Number(idUser) !== Number(postExist.userId)) {
    return res.status(401).json({
      message: 'Unauthorized user',  
    });
  }
  await PostService.deletePost(id);
  
  return res.status(204).json();
};

const searchPost = async (req, res) => {
  const { q } = req.query;

  const posts = await PostService.searchPost(q);

  if (!posts) return res.status(200).json([]);

  return res.status(200).json(posts);
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  searchPost,
};