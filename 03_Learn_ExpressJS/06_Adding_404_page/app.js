const express = require("express");
const parser = require("body-parser");

const adminRoute = require("./routes/admin");
const shopRoute = require("./routes/shop");

const app = express();
const PORT = 3000;

app.use(parser.urlencoded({ extended: false }));
// app.get("/favicon.ico", (req, res) => res.status(204));

app.use("/admin",adminRoute);
app.use(shopRoute);

app.use((req, res, next) => {
  res.status(404).send("<h1>PAGE NOT FOUND!</h1>");
});

app.listen(PORT, () => {
  console.log(`Server running on localhost:${PORT}`);
});
