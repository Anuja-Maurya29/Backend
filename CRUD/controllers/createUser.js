import userModel from "../models/userModel.js"
 export const createUser = (req,res,next)=>{
    const {name,email,password} = req.body

    if(!name||!email||!password){
        res.status(400).json({
            sucess:false,
            message:"All feilds are required"
        })
    }
const newUser = new userModel({
    ...req.body
})

newUser.save((error,data)=>{
    if(error){
        console.log(error);
    }
    else{
        res.status(200).send(data).json({
            sucess:true,
            message:"data inserted sucessfully"
        })
    }
})


}

