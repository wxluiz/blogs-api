/**
 * 
 * @param {import(sequelize).sequelize} sequelize 
 * @param {import(sequelize).DataTypes} DataTypes 
 * @returns 
 */

const { DataTypes } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  const Category = sequelize.define(
  'Category',
  {
    id: { type: DataTypes.INTEGER, primaryKey: true },
    name: DataTypes.STRING,
  },
  {
    timestamps: false,
    underscored: true,
  },
);

  return Category;
};
