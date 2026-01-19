const { log } = require("console");
const http = require("http");

const server = http.createServer((req, res) => {
  const url = req.url;

  if (url === "/") {
    res.write("<html>");
    res.write("<head><title>send the message</title></head>");
    res.write(
      '<body><form action="/message" method="POST"><input type="text" name="message" ><button type="submit">Send</button></form> </body>'
    );
    res.write("</html>");
    return res.end();
  }

  res.setHeader("Content-Type", "text/html");
  res.write("<html>");
  res.write("<head><title>this is my first page </title></head>");
  res.write("<body><h1> hello from my node.js server...</h1> </body>");
  res.write("</html>");
  res.end();
});
server.listen(3000);
