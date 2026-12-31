const express = require("express")
const app = express();

//all request going to be executed 
app.use((req,res,next)=>{
    console.log("Middleware hit")
    next()
})
app.get("/",(req,res)=>{
    res.send("HII")
})
app.get("/hi1",(req,res)=>{
    res.send("HIII1")
})
app.get("/hi2",(req,res)=>{
    res.send("HIII2")
})
app.get("/hi3",(req,res)=>{
    res.send("HIII3")
})
app.get("/hi4",(req,res)=>{
    res.send("HIII4")
})

app.listen(4011)