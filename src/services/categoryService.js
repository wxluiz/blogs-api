const { Category } = require('../models');

const createCategory = async (name) => {
  const existingCategory = await Category.findOne({ where: { name } });

  if (existingCategory) return { type: 'CATEGORY_ALREADY_IN_USE' };
  const newCategory = await Category.create({ name });
  console.log(newCategory);

  return newCategory;
};

module.exports = {
  createCategory,
};