const mongoose = require('mongoose');
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
const initData = require("./data.js");
const Listing = require("../models/listing.js");

async function main() {
    await mongoose.connect(MONGO_URL);
}
main().then(() => {
    console.log("DB connected");
}).catch((err) => {
    console.log(err);
})

const initDB = async () => {
    await Listing.deleteMany({});
    await Listing.insertMany(initData.data);
    console.log("data was initialised");
}
initDB();