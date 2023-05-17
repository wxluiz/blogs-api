const { Op } = require('sequelize');
const CategoryService = require('./categoryService');

const { BlogPost, User, Category, PostCategory } = require('../models');

const getAllPosts = async () => {
  const posts = await BlogPost.findAll({
    include: [
      { model: User, as: 'user', attributes: { exclude: ['password'] } },
      { model: Category, as: 'categories' },
    ],
  });

  return posts;
}; 

const createPost = async (title, content, categoryIds, userId) => {
  const categories = categoryIds
    .map((category) => CategoryService.getCategoryById(category));

    const resolvPromises = await Promise.all(categories);

    const notFound = resolvPromises.some((category) => category === null);

    if (notFound) return { type: 'CATEGORY_NOT_FOUD' };
    const newPost = await BlogPost.create({ title, content, userId });
  
    await categoryIds.map((category) => PostCategory
      .create({ postId: newPost.id, categoryId: category }));

    return newPost;
};

const getPostById = async (id) => {
  const post = await BlogPost.findOne(
      { where: { id },
        include: [
          { model: User, as: 'user', attributes: { exclude: ['password'] } },
          { model: Category, as: 'categories' },
      ],
    },
);

  if (!post) return { type: 'POST_DOES_NOT_EXIST' };

  return post;
};

const updatePost = async (id, title, content) => {
  const updatedPost = await BlogPost.update(
    { title, content },
    { where: { id } },
  );

  console.log(updatedPost);

  return updatedPost;
};

const deletePost = async (id) => {
  const post = await BlogPost.destroy({ where: { id } });

  return post;
};

const searchPost = async (q) => {
  const posts = await BlogPost.findAll({
    where: {
      [Op.or]: [

        { title: { [Op.substring]: q } },
        { content: { [Op.substring]: q } }, 
      ],
    },
    include: [
      { model: User, as: 'user', attributes: { exclude: ['password'] } },
      { model: Category, as: 'categories' },
    ],
  });

  return posts;
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  searchPost,
};