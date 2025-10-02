const express = require('express');
require('dotenv').config();
const app=express();
const port = process.env.PORT;

app.get('/',(req,res)=>{
    res.send("Hello Puneet");
})

app.get('/twitter',(req,res)=>{
    res.send("Hello Puneet form twitter");
})

app.get('/login',(req,res)=>{
    res.send("<h1>Hey Login with your ID</h1>");
})



app.listen(port,()=>{
    console.log(`this app is listneing on ${port}`);
    
})



