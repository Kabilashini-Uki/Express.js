const http = require('http')

const express=require('express')
const app=express()
app.use((req,res,next)=>{
    console.log("This is first Middlewere")
    next()
})

app.use((req,res,next)=>{
    console.log("This is second Middlewere")
    res.send("<h1>Hello express js<h1>")
})
const server =http.createServer(app);
server.listen(3000);