import dotenv from 'dotenv'
import app from "./app.js";
dotenv.config()

const Port=5000
// console.log(process.dotenv.PORT,);
app.listen(Port,()=>{
    console.log("server Started");
})
