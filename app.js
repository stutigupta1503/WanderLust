if (process.env.NODE_ENV != "production") {
  require("dotenv").config();
}
const express = require('express');
const mongoose = require('mongoose');
const app = express();
const Listing = require('./models/listing.js')
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const dbUrl = process.env.ATLASDB_URL;
const port = process.env.PORT || 8080;
const wrapAsync = require("./utils/wrapAsync.js");
const ExpressError = require("./utils/ExpressError.js");
const listingSchema = require("./schema.js");
main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(dbUrl);
}

const validateListing = (req, res, next) => {
  let { error } = listingSchema.validate(req.body);
    console.log(error);
    if(error) {
      let errMsg = error.details.map((el) => el.message).join(",");
      throw new ExpressError(400, errMsg);
    } else {
      next();
    }
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));

app.get("/", (req, res) => {
    res.redirect("/listings");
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
app.post("/listings",validateListing, async (req, res) => {
    let newListing = new Listing(req.body.listing);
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
app.put("/listings/:id",validateListing, async (req, res) => {
    let {id} = req.params;
    if(!req.body.listing) {
      throw new ExpressError(400, "Send valid data for listing!");
    }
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

app.all("/{*splat}", (req, res, next) => {
  next(new ExpressError(404, "Page not found!"));
})

// Error Handling Middleware
app.use((err, req, res, next) => {
  let {statusCode = 500, message ="Something went wrong!"} = err;
  res.status(statusCode).render("error.ejs", {err});
  // res.status(statusCode).send(message);
})

app.listen(port, () => {
  console.log(`server is listening to port ${port}`);
});
