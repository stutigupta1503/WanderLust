const express = require('express');
const mongoose = require('mongoose');
const app = express();
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main().then(() => {
    console.log("Connected to DB");
}).catch((err) => {
    console.log(err);
})

async function main() {
    await mongoose.connect(MONGO_URL);
}

app.get("/", (req, res) => {
    res.send("Hi, I'm Root!");
})

app.listen(8080, () => {
    console.log("Server is listening to port 8080");
})