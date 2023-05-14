/**
 * 
 * @param {import(sequelize).sequelize} sequelize 
 * @param {import(sequelize).DataTypes} DataTypes 
 * @returns 
 */

const { DataTypes } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define(
  'User',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true },
    displayName: DataTypes.STRING,
    email: DataTypes.STRING,
    password: DataTypes.STRING,
    image: DataTypes.STRING,
  },
  {
    timestamps: false,
    underscored: true,
    tableName: 'users'
  },
);

User.associate = (models) => {
  User.hasMany(models.BlogPost,
    { foreignKey: 'userId', as: 'posts' })
}

  return User;
};
