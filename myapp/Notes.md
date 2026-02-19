# Using async Api 
Syncronous code :
console.log("hello");
console.log("welcome");

// excecute one by one 

async api -> non blocking code 
niode js  -> single threaded , event driven, 
single thread -> all request handled by one thread -> speend and resource utilization 

# Rest API
1. client - server architecture 
response -> text , image , html(SSR) , json (CSR)
2. HTTP Methods GET , POST , PUT , DELETE, PATCH

browsers -> by default only works with get request 

# request and response objects in  Express

params  -> dynamic routes 
/users/:id
req.params.id  -> se param data ko ascess karte hai 
req.body -> jo bhi data frontend se ata hai vo body mei ata hai 
console(body) => undefined express dont kmow what data is comming so use middleware

# postman
for api testing 

# app.use(express.urlencoded({extended:false}))
it is express middleware used to parse the form data i.e data we sent from 
<form> using post 

# Content-Type: application/x-www-form-urlencoded  :
whenever req comes with this it convert body into js obj 
othrerwise req.body => undefined

# {extended:false}
tells express how to parse nested objects
false: only allows key :value pairs
true : allow nested obj or arrays

# Middleware 
a function that runs on every request and response  before reaching to routes handlers we can have ,multiple middlewares

app.use()=> for adding middleware function 
client => request => GET/users => express server => app.get('/users)
request => express server
express check the route and send response

client req  -> middleware can process -> if safe req forward => function app.get('/users')
if not safe -> request return and end reqires cycle

m1-> m2->m3

# what middlware can do ?
1. edit req, res object 
2. end req - res cycle 
3.call next middleware function
(auth, logging , error handling)

# styntax:
app.use((req,res,next)=>{
    console("moddleware excecuted")
    next();
})


