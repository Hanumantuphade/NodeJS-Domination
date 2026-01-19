const express = require("express");
const parser = require("body-parser");

const app = express();
const PORT = 3000;

app.use(parser.urlencoded({ extended: false }));
app.get("/favicon.ico", (req, res) => res.status(204));

app.use("/add-products", (req, res, next) => {
  res.send(
    `<form action="/product" method="POST"><input type="text" name="product"><button type="submit">Add Product</button></form>`
  );
});

app.post("/product", (req, res, next) => {
  console.log(req.body);

  res.redirect("/");
});
app.use("/", (req, res, next) => {
  res.send(
    `<html><head><title>this is express</title></head><body><h1>welcome to express js</h1></body></html>`
  );
});

app.listen(PORT, () => {
  console.log(`Server running on localhost:${PORT}`);
});
