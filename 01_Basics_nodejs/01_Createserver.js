const { log } = require("console");
const http = require("http");
const { parse } = require("path");

const server = http.createServer((req, res) => {
  console.log(req.headers);
  res.end("hello")
});

server.listen(3000)