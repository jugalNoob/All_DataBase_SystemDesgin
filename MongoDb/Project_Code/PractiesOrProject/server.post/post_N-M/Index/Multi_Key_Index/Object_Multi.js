MongoDB creates a multikey index.

Think:

Document

arrobjec
   │
   ├── student_1.name = Rahul
   ├── student_1.name = John
   └── student_1.name = Amit

             ↓

       Multikey Index
             │
       ┌─────┼─────┐
       ↓     ↓     ↓
     Amit  John  Rahul

This is one of the important things to understand for MongoDB interviews.


updateUserSchema.index({
  "arrobjec.student_1.name": 1
});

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


// Array / nested object index
updateUserSchema.index({
  "arrobjec.student_1.name": 1
});


// Normal index
updateUserSchema.index({
  name: 1
});


// Compound index
updateUserSchema.index({
  name: 1,
  email: 1
});


const User = mongoose.model("User", updateUserSchema);

export default User;

