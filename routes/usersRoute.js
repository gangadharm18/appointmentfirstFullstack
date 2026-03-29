const express=require('express')
const route=express.Router();
const userController=require('../controllers/userscontroller')


route.get('/',userController.getUsers)
route.post('/',userController.addUser)
route.put('/:id',userController.updateUser)
route.delete('/:id',userController.deleteUser)

module.exports=route;