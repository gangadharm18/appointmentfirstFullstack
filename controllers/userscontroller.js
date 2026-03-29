const users=require('../models/userModel')
const addUser=async(req,res)=>{
    try {
        const{username,email,phone}=req.body;
        const newUser=await users.create({
            username:username,
            email:email,
            phone:phone
        })
        res.status(201).json(newUser)
        
    } catch (error) {
         res.status(500).send(error.message)
         return;
    }
}
//update
const updateUser=async(req,res)=>{
    try {
         const id=req.params.id;
        const{username,email,phone}=req.body;
        const user=await users.findByPk(id)
        if(!user){
         res.status(404).send("user not found")
         return;
        }
       if(username)user.username=username;
       if(email)user.email=email;
       if(phone)user.phone=phone;
        
 
       await user.save();
       res.status(200).json(user);

        
    } catch (error) {
        res.status(500).send(error.message)
    }

}
//delete
const deleteUser=async(req,res)=>{
    
    try {
        const id=req.params.id;
        const user=await users.destroy({
           where :{
            id:id
           }
        })
        if(!user){
            res.status(404).send("user not found")
         return;
        }
        res.status(200).send(`user deleted`)
    } catch (error) {
         res.status(500).send(error.message)
    }

}

//to get all students
const getUsers=async(req,res)=>{
    
   try {
        
        const allUsers=await users.findAll()
        if(allUsers.length===0){
            res.status(404).send("users not found")
         return;
        }
          res.status(200).json(allUsers)
    } catch (error) {
         res.status(500).send(error.message)
    }

}

module.exports={
    addUser,
    updateUser,
    deleteUser,
    getUsers
}