const { log } = require("console");
const http = require("http");

const server = http.createServer((req, res) => {
  const url = req.url;
  const method = req.method;

  if (url === "/") {
    res.write("<html>");
    res.write("<head><title>this is Assinment</title></head>");
    res.write(
      '<body><form action="/create" method="POST"><input placeholder="Enter your name" type="text" name="user"><button type="submit">Create User</button></form></body>'
    );
    res.write("</html>");
    return res.end()
  }
 if (url === "/create" && method === "POST") {
  const data = [];

  req.on("data", (chunk) => {
    console.log(chunk);
    data.push(chunk);
  });

  req.on("end", () => {
    const parseBody = Buffer.concat(data).toString();
    console.log(parseBody);

    
  });
res.statusCode = 302;
    res.setHeader("Location", "/");
   return  res.end();
  
}


  if (url === "/user") {
    res.write("<html>");
    res.write("<head><title>this is Assinment</title></head>");
    res.write(
      "<body><h1>user name List</h1><ul><li>Hanumant Uphade</li><li>prashant Uphade</li><li>ajay Uphade</li></ul></body>"
    );
    res.write("</html>");
    return res.end()
  }
});
server.listen(3000);
