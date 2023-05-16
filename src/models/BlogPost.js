/**
 * 
 * @param {import('sequelize').Sequelize} sequelize 
 * @param {import('sequelize')} DataTypes 
 * @returns 
 */

const { DataTypes } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  const BlogPost = sequelize.define(
  'BlogPost',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: DataTypes.STRING,
    content: DataTypes.STRING,
    userId: DataTypes.INTEGER,
    published: DataTypes.STRING,
    updated: DataTypes.STRING,
  },
  {
    timestamps: false,
    underscored: true,
    tableName: 'blog_posts'
  },
);

BlogPost.associate = (models) => {
  BlogPost.belongsTo(models.User,
    { foreignKey: 'userId', as: 'user' });
}

  return BlogPost;
};