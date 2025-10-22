const mongoose = require("mongoose");

const ChairSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  chair_manager: {
    type: String,
    required: true,
  },
  faculty: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Faculty",
  },
});

module.exports = mongoose.model("Chair", ChairSchema);