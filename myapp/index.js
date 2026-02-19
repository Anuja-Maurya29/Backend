import express from 'express'
import users from './MOCK_DATA.json' with {type:'json'}
import fs from 'fs'


const port = 3000;
const app = express()

// middleware to handle post  runs on every object 
app.use(express.urlencoded({extended:false}))  

// my own middleware

app.use((req,res,next)=>{
    console.log("my own middleware");
    // res.json({msg:"hello middleware1"});
    next();
    
})

// get request  for all users list 
app.get('/',(req,res)=>{
    res.send("hello users")
    console.log(req.url,"request url");
      console.log(req.header,"request header");
        console.log(req.method,"request method");
    res.end();
})
// render an html page onm /users
app.get('/users',(req,res)=>{
    const html =`
    <h1>Welcome</h1>
   <ul>
   ${users.map((user)=>{
   return  `<li>${user.first_name}</li>`
   }).join('')}
   </ul>
    `
    res.send(html);
})

app.get('/api/users',(req,res)=>{
    res.json(users);
    res.end();
})

app.post('/api/users', (req,res)=>{
    const body = req.body
    console.log(body,"body data"); // undefined 
    users.push({id:users.length+1,...body})
    fs.writeFile('./MOCK_DATA.json',JSON.stringify(users),(err,data)=>{

        res.json({status:`user added with id ${users.length+1}`})
    })
})

// dynamic path parameters :id  in one route
app.route('/api/users/:id').get((req,res)=>{
    const userId = Number(req.params.id)
    const data = users.find((user)=>user.id===userId)
    console.log(data);
  return  res.json(data)
}).patch((req,res)=>{
   return res.json({status:"pending"})
}).delete((req,res)=>{
   return res.json({status:"pending"})
})

app.listen(port,()=>{
    console.log(`server is listning on port ${port}`);
})

