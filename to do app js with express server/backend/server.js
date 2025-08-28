const express = require('express');
const app = express();
const path = require('path');
const port = 3000;
const cors = require('cors');   //import cors
app.use(cors());    //allow all origins by default

app.use(express.json());    //parse raw json into js object
const filePath = path.join(__dirname, './data.json');

const fs = require('fs');

let todos = [];   //initialise array to hold incoming data
app.get("/", (req,res)=>{
    1 //read data
    const data = fs.readFileSync(filePath, 'utf8' )   //string "[]"=> []
    todos = JSON.parse(data);     //string to js object
    res.json(todos);
})



app.post("/", (req,res)=>{
    try {
         1 //read data
    const data = fs.readFileSync(filePath, 'utf8' )   //string "[]"=> []
    JSON.parse(data);     //string to js object
    const clientData = req.body.task;    //input value from frontend
    if(!clientData || typeof (clientData) !== 'string' || clientData.trim() == ""){
        return res.status(400).json({ message: "bad request error" });
    }

    //push data to array as object
    todos.push({task:clientData} );

    //write data
    fs.writeFileSync(filePath, JSON.stringify(todos));

    res.json(todos);
    console.log(todos);
    

    } catch (error) {
        console.log("eror found: ", error);
        res.status(500).json({ message: error?.message || "internal server error" })
    }
    
   

  
})




app.listen(port, ()=>{
    console.log("listening server at port no ", port);
    
})