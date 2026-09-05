Your Updateusers schema should be a 
separate model and referenced from
the User model instead of embedding
it. Also, your current code has syntax errors.

models/UpdateUser.js
import mongoose from "mongoose";

const updateUserSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Live",
      required: true,
      unique: true
    },

    failedAttempts: {
      type: Number,
      default: 0
    },

    blockedUntil: {
      type: Date,
      default: null
    },

    process: {
      type: String,
      enum: ["PENDING", "ERROR", "COMPLETED"],
      default: "PENDING"
    },

    status: {
      type: String,
      enum: ["INACTIVE", "ACTIVE"],
      default: "INACTIVE"
    },

    updateCount: {
      type: Number,
      default: 0
    },

    lastUpdateDate: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

export const UpdateUser = mongoose.model("UpdateUser", updateUserSchema);
models/User.js
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      required: true
    },

    formSubmitTime: {
      type: Date,
      default: Date.now
    },

    updateUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "UpdateUser"
    }
  },
  {
    optimisticConcurrency: true,
    versionKey: "__v"
  }
);

export const User = mongoose.model("Live", userSchema);