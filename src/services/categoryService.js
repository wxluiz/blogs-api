const { Category } = require('../models');

const createCategory = async (name) => {
  const existingCategory = await Category.findOne({ where: { name } });

  if (existingCategory) return { type: 'CATEGORY_ALREADY_IN_USE' };
  const newCategory = await Category.create({ name });
  console.log(newCategory);

  return newCategory;
};

const getAllCategories = async () => {
  const categories = await Category.findAll();

  return categories;
};

const getCategoryById = async (id) => {
  const category = await Category.findOne({ where: { id } });

  return category;
};

module.exports = {
  getAllCategories,
  getCategoryById,
  createCategory,
};