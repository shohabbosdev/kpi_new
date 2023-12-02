import mongoose from "mongoose";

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

export default mongoose.model("Sector", SectorSchema);
