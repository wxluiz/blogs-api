/**
 * 
 * @param {import('sequelize').Sequelize} sequelize 
 * @param {import('sequelize')} DataTypes 
 * @returns 
 */

const { DataTypes } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  const PostCategory = sequelize.define(
  'PostCategory',
  {
    postId: { type: DataTypes.INTEGER, primaryKey: true },
    categoryId:{ type: DataTypes.INTEGER, primaryKey: true },
  },
  {
    timestamps: false,
    underscored: true,
    tableName: 'posts_categories'
  },
);

PostCategory.associate = (models) => {
  models.BlogPost.belongsToMany(models.Category, {
    as: 'categories',
    through: PostCategory,
    foreignKey: 'postId', // se refere ao id de Book na tabela de `users_books`
    otherKey: 'categoryId', // se refere a outra chave de `users_books`
  });

  models.Category.belongsToMany(models.BlogPost, {
    as: 'posts',
    through: PostCategory,
    foreignKey: 'categoryId', // se refere ao id de Book na tabela de `users_books`
    otherKey: 'postId',
  })
}

  return PostCategory;
};