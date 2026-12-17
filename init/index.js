require("dotenv").config();

const mongoose = require("mongoose");
const MONGO_URL = process.env.ATLASDB_URL;

const initData = require("./data.js");
const Listing = require("../models/listing.js");

async function main() {
    await mongoose.connect(MONGO_URL);
    console.log("DB connected");

    await initDB();

    await mongoose.connection.close();
}

const initDB = async () => {
    await Listing.deleteMany({});
    await Listing.insertMany(initData.data);
    console.log("Data was initialised");
};

main().catch((err) => {
    console.log(err);
    process.exit(1);
});
