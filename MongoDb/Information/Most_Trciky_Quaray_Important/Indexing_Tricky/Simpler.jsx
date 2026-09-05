import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number
});

// 1. Single-field index
studentSchema.index({ name: 1 });

// 2. Compound index
studentSchema.index({ name: 1, email: 1, age: 1 });

// 3. Unique index
studentSchema.index({ email: 1 }, { unique: true });

// 4. Single-field index
studentSchema.index({ age: 1 });

const Student = mongoose.model("Student", studentSchema);
Easy rule
schema.index({ field: 1 })
             ↓
          index field

1  → ascending
-1 → descending

{ name: 1, email: 1 }
         ↓
    compound index

{ email: 1 }, { unique: true }
         ↓
    unique index

Your original:

student.createIndex(name)

❌ Not the normal Mongoose schema syntax.