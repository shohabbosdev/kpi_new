const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  avatar: {
    type: String,
  },
  fullName: {
    type: String,
    required: true,
  },
  post: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    required: true,
    default: "teacher",
  },
  faculty: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Faculty",
  },
  chair: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Chair",
  },
  sector: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Sector",
  },
  state: {
    type: String,
    default: "",
  },
});

module.exports = mongoose.model("User", UserSchema);