const express = require('express');
const app = express();

app.get("/", (req, res, next)=>{
    res.json({success: true, message: "Server is running"})
})

app.listen(8080, ()=>{
    console.log(`Server has started on port: http://localhost:8080`)
})