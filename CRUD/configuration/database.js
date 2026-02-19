import mongoose from 'mongoose'
import env from 'dotenv'

const DbConnect = async ()=>{

  try{

    await mongoose.connect(process.env.DB_URI)
    console.log("database connected");
  }
  catch(error){
    console.log(error);
    process.exit(1);
  }


}
export default DbConnect