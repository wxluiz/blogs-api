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
    age: DataTypes.DATE,
    password: DataTypes.STRING,
    image: DataTypes.STRING,
  },
  {
    timestamps: false,
    underscored: true,
  },
);

  return User;
};
