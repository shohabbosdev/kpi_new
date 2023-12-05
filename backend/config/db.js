import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://jamshid-abdukarimov:SC7iHOylR0YrCkp9@cluster0.nzknnbh.mongodb.net/kpi?retryWrites=true&w=majority"
    );

    console.log("DB OK");
  } catch (error) {
    console.log("DB error", error);
  }
};
export default connectDB;
