const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("Welcome to my AI Application!");
});

app.get("/health", (req, res) => {
    res.json({
        status: "success",
        message: "App is running"
    });
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});