const {DataTypes}=require('sequelize')
const sequelize=require('../utils/database_connection')

const users=sequelize.define('users',{
     id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true,
        allowNull:false
    },
    username:{
        type:DataTypes.STRING,
        allowNull:false
     
    },
    email:{
        type:DataTypes.STRING,
        allowNull:false
     
    },
    phone:{
        type:DataTypes.STRING,
        allowNull:false
    }



})
module.exports=users;

