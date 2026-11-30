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
      trim: true,
        match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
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


    status: {
      type: String,
      enum: ["active", "inactive", "blocked"],
      default: "active"
    },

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


//ArrayObject Indexing  --All Index 
studentSchema.index({ "arrobjec.student_1.name": 1 });

// ArrayObject With seconf Object Index 

// Array / nested object index
updateUserSchema.index({
  "arrobjec.student_1.name": 1
});




// Single Index 
studentSchema.index({ name: 1 });

// 2. Compound index
studentSchema.index({ name: 1, email: 1, age: 1 });

// 3. Unique index
studentSchema.index({ email: 1 }, { unique: true });

// 4. Single-field index
studentSchema.index({ age: 1 });


// 4.Sparse  
studentSchema.index({ email: 1 } , {Sparse :true});


