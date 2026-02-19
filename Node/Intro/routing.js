// routing in node using http module 

const http = require('http')

http.createServer(function(req,res){
    res.writeHead(200,{'content-type':'text/html'}); //response in header
    
    const url = req.url;
    if(url==='/about'){
        res.write("thsi is an about page")
        res.end();
    }
    else if(url ==='/product')
    {
        res.write("this is an product page ")
        res.end();
    }
    else{
        res.write("hello user")
        res.end();
    }

}).listen(3000, function(){
    console.log("server is listning on port 3000");
})