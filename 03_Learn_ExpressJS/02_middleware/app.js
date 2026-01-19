    const express = require("express");

    const app = express();
    const PORT = 3000;

    app.use((req, res, next) => {
    console.log("this is the first middleware ");
    next();
    });

    app.use((req, res, next) => {
    console.log("this is second middleware");

    res.send(
        `<html><head><title>this is express</title></head><body><h1>welcome to express js</h1></body></html>`
    );
    });

    app.listen(PORT, () => {
    console.log(`Server running on localhost:${PORT}`);
    });
