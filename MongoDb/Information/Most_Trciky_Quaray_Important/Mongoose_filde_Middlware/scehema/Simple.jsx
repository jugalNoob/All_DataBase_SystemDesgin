import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  password: {
    type: String,
    required: true
  },

  countNumber: {
    type: Number,
    default: 0,
    unique: true
  },

  // Array of strings
  hobbies: [
    {
      type: String
    }
  ],

  // Array of objects
  arrayObject: [
    {
      name: {
        type: String
      },
      age: {
        type: Number
      }
    }
  ]
});

const User = mongoose.model("User", userSchema);

export default User;




{
  name: "Jugal",
  email: "jugal@gmail.com",
  password: "123456",
  countNumber: 0,
  hobbies: ["Coding", "Cricket"],
  arrayObject: [
    {
      name: "JavaScript",
      age: 2
    },
    {
      name: "Node.js",
      age: 3
    }
  ]
}