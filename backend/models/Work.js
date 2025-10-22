const mongoose = require("mongoose");

const WorkSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true,
  },
  files: {
    type: [String],
  },
  sector: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Sector",
  },
  sector_item: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "SectorItem",
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  chair: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Chair",
  },
  faculty: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Faculty",
  },
  self_rate: {
    type: Number,
    default: 0,
  },
  given_rate: {
    type: Number,
    default: 0,
  },
  rated: {
    type: Boolean,
    default: false,
  },
  comment: {
    type: String,
    default: "",
  },
});

module.exports = mongoose.model("Work", WorkSchema);