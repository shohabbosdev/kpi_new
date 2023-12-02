import mongoose from "mongoose";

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

export default mongoose.model("Chair", ChairSchema);
