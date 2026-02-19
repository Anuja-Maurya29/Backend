import dotenv from 'dotenv'
import cors from 'cors'
dotenv.config()
import express from 'express'
import DbConnect from './configuration/database.js'
import createRouter from './routes/createRoute.js'
import readRouter from './routes/readRoute.js'

const app = express() 
app.use(express.json())
app.use(cors())
app.use(express.urlencoded({extended:true}))
app.use('/api',createRouter)
app.use('/api',readRouter)


const PORT = process.env.PORT||5000;
//calling db connect function 
DbConnect();

app.get('/',(req,res)=>{
    res.send("db connected then server started")
})
app.listen(PORT,()=>{
    console.log(`server started on port:${PORT}`);
})