Memory Trick

SQL                MongoDB/Mongoose
-----------------------------------
Table      →       Collection
Row        →       Document
Column     →       Field
Schema     →       Schema



Example Using Many Field Types
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  age: Number,
  isAdmin: Boolean,
  salary: mongoose.Schema.Types.Decimal128,
  profileImage: Buffer,
  hobbies: [String],
  address: {
    city: String,
    state: String
  },
  settings: {
    type: Map,
    of: String
  },
  company: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Company"
  },
  createdAt: Date,
  anyData: mongoose.Schema.Types.Mixed
});
MongoDB Document
{
  "_id": "689...",
  "name": "Jugal",
  "age": 22,
  "isAdmin": false,
  "hobbies": ["Coding", "Cricket"],
  "address": {
    "city": "Jammu",
    "state": "J&K"
  },
  "createdAt": "2026-07-29T10:00:00Z"
}

Here:

name → Field
age → Field
isAdmin → Field
hobbies → Field
address → Nested field
createdAt → Field