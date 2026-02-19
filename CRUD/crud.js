import express from 'express'
// import data from '../userModel.js'
import userModel from './models/userModel.js'


const app = express();
app.use(express.json())

app.get('/',(req,res)=>{
    res.send("hello everone")
})


//create user 
app.get('/create', async (req,res)=>{
     let user =await userModel.create({
        name:"Anuja",
        userName:"anuja_maurya",
        email:"anuja@1234",
        age:21
    })
    res.send(user)
})

//update findOneAndUpdate(findone,update,{new:true})
app.get('/update',async (req,res)=>{
      let updatedUser = await userModel.findOneAndUpdate({userName:"anuja_maurya"},{name:"Anuja Maurya"},{new:true})
    res.send(updatedUser)
})

//read user 
app.get('/read',async (req,res)=>{
    let users = await  userModel.find()
    res.send(users)

})

app.get('/delete',async (req,res)=>{
    let RemainingUser= await userModel.deleteOne({name:"Anuja Maurya"})
    res.send(RemainingUser)
})


const PORT = 3000;
app.listen(PORT,()=>{
    console.log("server started on Port on :",PORT);
})
