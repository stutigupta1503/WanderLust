const express = require('express');
const mongoose = require('mongoose');
const app = express();
const Listing = require('./models/listing.js')
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");

main().then(() => {
    console.log("Connected to DB");
}).catch((err) => {
    console.log(err);
})

async function main() {
    await mongoose.connect(MONGO_URL);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));

app.get("/", (req, res) => {
    res.send("Hi, I'm Root!");
})

// Index Route
app.get("/listings", async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", {allListings});
})

// Create Route
app.get("/listings/new", (req, res) => {
    res.render("listings/new.ejs");
})
app.post("/listings", async (req, res) => {
    let listing = req.body.listing;
    let newListing = new Listing(listing);
    await newListing.save();
    res.redirect("/listings");
});

// Show Route
app.get("/listings/:id", async (req, res) => {
    let {id} = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/show.ejs", {listing});
})

// Edit Route
app.get("/listings/:id/edit", async (req, res) => {
    let {id} = req.params;
    let listing = await Listing.findById(id);
    res.render("listings/edit.ejs", {listing});
})

// Update Route
app.put("/listings/:id", async (req, res) => {
    let {id} = req.params;
    await Listing.findByIdAndUpdate(id, {...req.body.listing});
    res.redirect(`/listings/${id}`);
})

// Delete Route
app.delete("/listings/:id", async (req, res) => {
    let {id} = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    res.redirect("/listings");
})

// app.get("/testListing", async (req, res) => {
//     const sampleListing = new Listing({
//         title: "My new Villa",
//         description: "By the Beach",
//         price: 2500,
//         location: "Goa",
//         country: "India"
//     })
//     await sampleListing.save();
//     res.send("Success!");
// })

app.listen(8080, () => {
    console.log("Server is listening to port 8080");
})

// https://media.istockphoto.com/id/2283213133/photo/sunset-time-view-of-taj-mahal-palace-hotel-and-gateway-of-india-mumbai-india.jpg?s=1024x1024&w=is&k=20&c=loxlvVVwrXRLGo7Rn4GRM02rmAtXLiJKTyNtGAeSM-g=