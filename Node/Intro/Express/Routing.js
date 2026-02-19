const express = require('express')
const app = express();
const port = 6000;

// app.get()

app.get('/',(req,res)=>{
res.send("hello from express routing")
});

app.get('/about',(req,res)=>{
    res.send("about page from express routing")
});

app.get('/product',(req,res)=>{
    res.send("contact page from express routing")
});

app.listen(port,()=>{
    console.log(`server is listning on port ${port}`);
})