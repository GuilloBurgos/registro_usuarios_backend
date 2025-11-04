const {Sequelize, Model} = require('sequelize')
const sequelize = new Sequelize('registro_app','root','',{
    host: 'localhost',
    dialect:'mysql'
})

sequelize.authenticate().then(()=>console.log('Conectado a MYSQL con Sequelize')).catch(err => console.error('Error de conexiòn:',err))

module.exports = sequelize