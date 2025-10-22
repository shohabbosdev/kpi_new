const mongoose = require("mongoose");

const Statistics = new mongoose.Schema({
  chair: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Chair",
  },
  sectorItem: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "SectorItem",
  },
  sector: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Sector",
  },
  faculty: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Faculty",
  },
  given_rate: {
    type: Number,
    default: 0,
  },
  self_rate: {
    type: Number,
    default: 0,
  },
});

module.exports = mongoose.model("Statistics", Statistics);