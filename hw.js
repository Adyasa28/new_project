const express = require("express");
const app = express();

function logger(req,res,next){
    const date = new Date().toLocaleString();

    console.log(`${req.method} ${req.originalUrl} ${date}`)

    next();
}

app.use(logger)

app.get("/",(req,res)=>{
    res.send("Movie Ticket Booking API")
})

app.listen(4008,()=>{
    console.log("Server is running ")
})