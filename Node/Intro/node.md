# understanding http 
HTTP request 
HTTP response

Common methods -
GET , POST, PUT, DELETE ,HEAD

# status code
http status code tells if request completes sucessfully or not 

# Node modules 
modules -> seperate library/files
 # type of node modules:-
 
 # 1 Built In-
 fs- file system  
 path- file paths
 os - system info 
 http- create servers 

 # 2    Third party modules (need installation)
 express
 mongoose
 jwt

 # Custom modules
 modules.export = xyz;
  const xyz = require('/path)


# file system modules fs 
The fs (File System) module in Node.js provides an API for interacting with the file system. Uses:
Read Files
Write Files
Append Files
Close Files
Delete Files


# It has two approaches Asyncronous and syncronous
# syncronous: (readFileSync)
blocking code -> it block next command from executing
# asyncronous: (readFile)
non - blocking code 

# Routing in node js
Routing -> Routing is the process of deciding how a server should respond to different requests made by users. based on url and type of request.

# Two ways :
1. native http:
using built in http modules we manully handles diffrent  http methods and url  
we manully check the url type and then  provide response

2. express framework
simplifies routing nad server side in this we dont need to check the url type manually
 express provide built in methods like app.get('/path',callback), app.post()

 port -> In Express.js, a port serves as a numerical endpoint on a server where your Express application listens for incoming network requests.

 app.listen(port,()=>{})

