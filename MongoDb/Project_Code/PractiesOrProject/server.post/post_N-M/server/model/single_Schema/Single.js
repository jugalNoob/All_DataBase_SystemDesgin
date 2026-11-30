import mongoose from "mongoose";

const updateUserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      maxlength: 10,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    random: {
      type: Number,
      min: 0,
      max: 5,
      default: 0
    },

    array: [
      {
        name: {
          type: String,
          required: true
        }
      }
    ],

    arrobjec: [
      {
        student_1: {
          name: {
            type: String
          }
        },

        student_2: {
          name: {
            type: String
          }
        }
      }
    ]
  },
  {
    timestamps: true
  }
);