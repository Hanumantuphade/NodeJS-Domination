const path = require("path")

const express = require("express");
const parser = require("body-parser");

const adminData = require("./routes/admin");
const shopRoute = require("./routes/shop");

const app = express();
const PORT = 3000;

app.use(parser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));

// app.get("/favicon.ico", (req, res) => res.status(204));

app.use("/admin",adminData.routes);
app.use(shopRoute);

app.use((req, res, next) => {
  res.status(404).sendFile(path.join(__dirname,"views","404_page.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on localhost:${PORT}`);
});
