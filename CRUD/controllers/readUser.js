import userModel from "../models/userModel.js"
 export const readUser =async (req,res,next)=>{
    try{

        const userData =  await userModel.find({})
    
        res.send(userData)   
    }
    catch(error){
        console.log(error);
    }


    
}



        // const userData =  await userModel.find({},{name:1,email:1})

