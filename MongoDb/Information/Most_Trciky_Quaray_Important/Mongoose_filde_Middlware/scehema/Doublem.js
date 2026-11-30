
const userSchema = new mongoose.Schema({
  name: String,
  email: String
});

const User = mongoose.model("User", userSchema);


const messageSchema = new mongoose.Schema({

  
  from: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },




  to: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  message: String
});

const Message = mongoose.model("Message", messageSchema);

// type → what type of data is stored
// ref  → which Mongoose model this ObjectId refers to