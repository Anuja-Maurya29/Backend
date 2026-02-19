# need for express
Other common web-development tasks are not directly supported by Node itself. If you want to add specific handling for different HTTP verbs (e.g., GET, POST, DELETE, etc.), separately handle requests at different URL paths ("routes"), serve static files, or use templates to dynamically create the response, Node won't be of much use on its own.

# expreess  - > node js web frameworks
 1. handles request for difrent url path(routes)
 2. Itegrating with view - data into templates
 3. additional request -> middleware

 # traditionsl data driven website:
 client request->what action to perform-> url pattern or http verbs(get , post put ,delete)->read/write operation -> response -> dynamic result generated 

 # Express 
 methods for each http verb and url pattern(route)methods for view template to renderesponse
Express middlewares -> cookies,session,users,get post etc 

1. Middleware :
Middleware in Express refers to functions that process requests before reaching the route handlers. These functions can modify the request and response objects, end the request-response cycle, or call the next middleware function. Middleware functions are executed in the order they are defined. They can perform tasks like authentication, logging, or error handling. Middleware helps separate concerns and manage complex routes efficiently.

(req, res, next) => {}: This is the middleware function where you can perform actions on the request and response objects before the final handler is executed.
next(): This function is called to pass control to the next middleware in the stack if the current one doesn't end the request-response cycle.

 # what middleware do ?
 1. excecute code
 2. modify request and response
 3. end the request - response cycle
 4. call teh next middleware
