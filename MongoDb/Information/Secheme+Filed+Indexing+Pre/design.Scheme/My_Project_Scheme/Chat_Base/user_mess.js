  import mongoose from "mongoose";



const messageSchema = new mongoose.Schema({
  from: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  to: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  message: String,
}, { timestamps: true });


const Message = mongoose.model("Message", messageSchema);

export default Message;




// const messageSchema = new mongoose.Schema({
//   from: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "User",
//     required: true
//   },
//   to: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "User",
//     required: true
//   },
//   message: {
//     type: String,
//     trim: true
//   },

//   // 🔥 NEW FIELDS
//   messageType: {
//     type: String,
//     enum: ["text", "image", "video", "file"],
//     default: "text"
//   },

//   isSeen: {
//     type: Boolean,
//     default: false
//   },

//   deliveredAt: Date,
//   seenAt: Date,

//   // reply feature
//   replyTo: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "Message"
//   }

// }, { timestamps: true });
