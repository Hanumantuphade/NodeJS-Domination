const { log } = require("console");
const http = require("http")

const server= http.createServer((req,res)=>{
    console.log(req.url,req.method,req.headers);
    
})

server.listen(3000,()=>console.log("server Running on http://localhost:3000/"))