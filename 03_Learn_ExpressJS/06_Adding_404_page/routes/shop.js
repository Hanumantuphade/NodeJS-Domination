const express =require("express")

const router =express.Router();

router.get("/", (req, res, next) => {
  res.send(
    `<html><head><title>this is express</title></head><body><h1>welcome to express js</h1></body></html>`
  );
});
module.exports=router