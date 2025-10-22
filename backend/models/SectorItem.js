const mongoose = require("mongoose");

const SectorItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  sector: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Sector",
  },
  rate: {
    type: Number,
    default: 0,
  },
});

module.exports = mongoose.model("SectorItem", SectorItemSchema);