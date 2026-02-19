import mongoose from 'mongoose'

// creating schema
const userSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is required"]
    },
    email:{
        type:String,
        unique:[true,"User Already exists"],
        required:[true,"Email is required"]
    },
    password:{
        type:String,
        required:[true,"Password is required"]
    }

})

// model for creting a collection 
const userModel = mongoose.model("user",userSchema)
export default userModel

