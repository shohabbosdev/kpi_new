import mongoose from "mongoose";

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

export default mongoose.model("SectorItem", SectorItemSchema);
