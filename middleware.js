const express = require("express")
const app = express();

function logger(req,res,next){
    console.log("Middleware hit")
    next()
}
function logger1(req,res,next){
    console.log("middleware 1 hit")
    next()
}
app.use(logger1)
//all request going to be executed 
app.use(logger)

app.get("/",(req,res)=>{
    res.send("HII")
})
app.get("/hi1",logger1,(req,res)=>{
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