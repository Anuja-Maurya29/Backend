import express from 'express'
const port = 3000;

const app = express();

app.get('/',(req,res)=>{
res.send("hello from express")
});

app.get('/about',(req,res)=>{
    res.send("About routing from express")
});

app.get('/contact',(req,res)=>{
    res.send("Contact routing from express")
});
app.listen(port,()=>{
    console.log(`listening from port:"${port}`);
})