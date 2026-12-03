const express = require("express");
const app = express();
const { recordVisit } = require("./controllers/visitController");

app.get("/", (req, res) => {
    res.send("My own app is running inside Docker!");
});

app.get("/visits", recordVisit);

app.listen(3000, () => {
    console.log("Listening on port 3000");
});