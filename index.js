const express=require('express')
const app=express();
app.use(express.json())
const path = require("path");
var cors = require('cors')
app.use(cors())
app.set('view engine','ejs')
const db=require('./utils/database_connection')
const usersRoute=require('./routes/usersRoute')

app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));


db.sync({force:true}).then(()=>{                     //if table exist dont recreate it if true every time tables drop and recreate it
    app.listen(3000,()=>{
    console.log("listening to server")

})

}).catch((err)=>{
    console.log(err)
})
app.get('/',(req,res)=>{
    res.render('index')
})
app.use('/users',usersRoute)
app.use((req,res)=>{
    res.status(404).send("page not Found")
})