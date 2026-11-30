import mongoose from "mongoose";

const mediaSchema = new mongoose.Schema(
  {
    filename: {
      type: String,
      required: true,
    },
    storagePath: {
      type: String,
      required: true,
      unique: true,
    },
    url: {
      type: String,
      required: true,
    },
    contentType: String,
    size: Number,
  },
  { timestamps: true }
);

export default mongoose.model("Media", mediaSchema);