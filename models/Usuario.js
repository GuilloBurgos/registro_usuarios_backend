const {DataTypes} = require('sequelize')
const sequelize = require('../db')

const Usuario = sequelize.define('Usuario', {
  nombre: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false },
  telefono: { type: DataTypes.STRING, allowNull: false },
  password: { type: DataTypes.STRING, allowNull: false },
  imagenUrl: { type: DataTypes.STRING }
}, {
  timestamps: false  
});

module.exports = Usuario