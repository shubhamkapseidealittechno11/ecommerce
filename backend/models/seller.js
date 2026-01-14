'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Seller extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // Seller has many Products
      Seller.hasMany(models.Product, {
        foreignKey: 'sellerId',
        as: 'products'
      });

      // Seller has many Orders
      Seller.hasMany(models.Order, {
        foreignKey: 'sellerId',
        as: 'orders'
      });
    }
  }
  Seller.init({
    name: DataTypes.STRING,
    email: DataTypes.STRING,
    password: DataTypes.STRING,
    phone: DataTypes.STRING,
    address: DataTypes.TEXT
  }, {
    sequelize,
    modelName: 'Seller',
  });
  return Seller;
};