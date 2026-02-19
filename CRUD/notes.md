# Data Srorage  -> to store user info 

# DataBase Types:
SQL,NoSql

SQL -> in tabular format(rows and col)
NoSql -> object format 

# MongoDb -> NOSql based database 

{
    age:25,
    name:"anuja"
}

# backend -> application server(node) & database server (mongoDb)
application server -> handle routes ,request,response,login ,logout etc 
database server -> deals  with data request 

database-> colections->Document
# Terminologies 
1. Collections :identities under a database
2. Document : a single entity data

moongose.connect => database gets  created 
model create => collection gets created
CREATE        => document got created 


Schema -> structure of your data
model -> collecting created using Schema(crud)

# installation 
1. MongoDb -> instal communit edition 


# project setup 
install express nad moongose
moongose -> helps communication btw node server and mongodb server 

# moongoose :
ODM -> library that makes database interaction easy by  providing  schemas based architecture to define documents
 seamless itegration
 schema based structure
 build in validations


# ways to connect with mongodb 
1. LOCAL:connect to local mongo db server 
stntax: mongodb://localhost:27017//db_name

2. MongoDb Atlas : using srv /standard atlas

3. commpass gui:

4. mongosh : mongo shell 

 # conection with moongoses
 step 1. import/require mongoose 
 step 2. establish connection using mongoose.connect()