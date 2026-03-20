'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Receta extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  };
  Receta.init({
    titulo: DataTypes.STRING,
    ingredientes: DataTypes.TEXT,
    dificultad: DataTypes.STRING,
    utensilios: DataTypes.TEXT,
    modo_preparacion: DataTypes.TEXT,
    imagen: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Receta',
  });
  return Receta;
};
