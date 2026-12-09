const express = require('express');
const mongoose = require('mongoose');
const app = express();
const Listing = require('./models/listing.js')
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main().then(() => {
    console.log("Connected to DB");
}).catch((err) => {
    console.log(err);
})

async function main() {
    await mongoose.connect(MONGO_URL);
}

app.get("/testListing", async (req, res) => {
    const sampleListing = new Listing({
        title: "My new Villa",
        description: "By the Beach",
        price: 2500,
        location: "Goa",
        country: "India"
    })
    await sampleListing.save();
    res.send("Success!");
})

app.get("/", (req, res) => {
    res.send("Hi, I'm Root!");
})

app.listen(8080, () => {
    console.log("Server is listening to port 8080");
})