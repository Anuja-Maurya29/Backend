// fs module for read/write operations 
// raedFile ,

// async read
const { error } = require('console');
const fs = require('fs')
 fs.readFile('file1.txt', function(error,data){
    setTimeout(()=>{
console.log("hello Anuja");
    },3000)
    if(error){
        console.log(error);

    }
    else{
        console.log("file data:",data.toString());
    }
})

console.log("sync read");

//sync read

const data = fs.readFileSync('file1.txt')
setTimeout(()=>{
console.log("weeeeeeee");
},2000)
// console.log(data,"data");
console.log("sync read" ,data.toString());

// writing to a file 
const msg = "new msg for u";
fs.writeFile('file1.txt',msg, (err)=>{
    if(err){
        console.log(err);
    }
    console.log("file writing completed");
})



// opeaning a file fs.open()