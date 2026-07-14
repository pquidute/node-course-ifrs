const mongoose = require("mongoose");

const connectMongoDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/ITEMS_DB");
    console.log("Connected to MongoDB successfully");
  } catch (error) {
    console.log(`Error connecting to MongoDB: ${error}`);
    process.exit(1);
  }
};

connectMongoDB();

module.exports = connectMongoDB();
