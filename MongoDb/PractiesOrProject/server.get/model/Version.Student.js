import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
   formSubmitTime: { 
      type: Date, 
      default: Date.now   // automatically stores submit time
    },
    password :{ type: String, required: true, unique: true },
    // balance: { type: Number, default: 0 },

    lastUpdateDate: { type: Date, default: null } // last update / last login
  },
  {
    optimisticConcurrency: true,
    versionKey: "__v",
   // timestamps: true  // 🔥 automatically adds createdAt & updatedAt          // ✅ default version field
  }
);

export const User = mongoose.model("Live", userSchema);
