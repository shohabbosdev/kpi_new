const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const dbUrl = process.env.DB_URL || "mongodb+srv://jamshid-abdukarimov:SC7iHOylR0YrCkp9@cluster0.nzknnbh.mongodb.net/kpi?retryWrites=true&w=majority";
    await mongoose.connect(dbUrl);

    console.log("DB OK");
  } catch (error) {
    console.log("DB error", error);
    process.exit(1); // Exit process with failure
  }
};
module.exports = connectDB;