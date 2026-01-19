const express = require("express");
const parser = require("body-parser");

const adminRoute = require("./routes/admin");
const shopRoute = require("./routes/shop");

const app = express();
const PORT = 3000;

app.use(parser.urlencoded({ extended: false }));
// app.get("/favicon.ico", (req, res) => res.status(204));

app.use(adminRoute);
app.use(shopRoute);

app.listen(PORT, () => {
  console.log(`Server running on localhost:${PORT}`);
});
