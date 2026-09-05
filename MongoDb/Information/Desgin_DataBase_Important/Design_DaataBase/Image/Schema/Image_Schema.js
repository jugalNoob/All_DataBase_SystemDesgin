import mongoose from "mongoose";

const imageSchema = new mongoose.Schema(
  {
    fileName: {
      type: String,
      required: true,
    },

    url: {
      type: String,
      required: true,
    },

    publicId: {
      type: String, // Cloudinary/S3 key (optional)
    },

    size: {
      type: Number, // bytes
    },

    mimeType: {
      type: String,
      enum: ["image/jpeg", "image/png", "image/webp"],
    },

    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Image", imageSchema);