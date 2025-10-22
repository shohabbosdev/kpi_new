const mongoose = require("mongoose");

const DeadlineSchema = new mongoose.Schema({
  start_date: {
    type: Date,
    required: true,
  },
  end_date: {
    type: Date,
    required: true,
  },
  passing_rate: {
    type: Number,
    required: true,
  },
  for: {
    type: String,
  },
});

module.exports = mongoose.model("Deadline", DeadlineSchema);