// just like normal js file
const add = require('/home/developer/Node/add.js')
function hello(msg){
console.log("hello",msg);
}

hello("Anuja")

// console.log(window); ->ReferenceError: window is not defined

// custom module 
console.log(add(4,3));