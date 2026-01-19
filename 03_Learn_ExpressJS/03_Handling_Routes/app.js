const express = require("express");

const app = express();
const PORT = 3000;

// app.get("/favicon.ico", (req, res) => res.status(204));

app.use("/", (req, res, next) => {
  console.log("this runs allways ");
  next();
});
app.use("/add-products", (req, res, next) => {
  console.log("this is the first middleware ");
  res.send(`<h1>The "Add Products"Page</h1>`);
});

app.use("/", (req, res, next) => {
  console.log("this is second middleware");
  res.send(
    `<html><head><title>this is express</title></head><body><h1>welcome to express js</h1></body></html>`
  );
});

app.listen(PORT, () => {
  console.log(`Server running on localhost:${PORT}`);
});
