import bcrypt from 'bcrypt'
const password = "Anuja@1234"
const saltOrRounds=10;

bcrypt.hash(password,saltOrRounds,(error,hash)=>{
    if(error){
        console.log(error);
        return;
    }
    
        console.log(hash);
    

});

// compare password 

const hashedPassword="$2b$10$MoX27dazJMlCtD4ZBSeDb.AhdBSNEIRNGM2hqynw5izoSU8EX.vZ2"
bcrypt.compare(password,hashedPassword,(error,result)=>{
    if(error){
        console.log(error,"error");
        return
    }
    if(result){
        console.log(result,"password is correct");
    }
    else{
        console.log("password is incorrect");
    }
})