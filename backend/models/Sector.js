const mongoose = require("mongoose");

const SectorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  rate: {
    type: Number,
    default: 0,
  },
});

module.exports = mongoose.model("Sector", SectorSchema);