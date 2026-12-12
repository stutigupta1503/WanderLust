const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title: { type: String, required: true, },
    description: { type: String, required: true, },
    image: { type: String,
        default: "https://unsplash.com/photos/a-backyard-with-a-pool-surrounded-by-grass-LlNQiQfUlso",
        set: (v) => v===""? "https://unsplash.com/photos/a-backyard-with-a-pool-surrounded-by-grass-LlNQiQfUlso": v
    },
    price: { type: Number },
    location: { type: String },
    country: { type: String },
})

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;