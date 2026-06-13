const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String
});

const ProfileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    type: mongoose.Schema.Types.name,
    ref: "User"
  },
  age: Number,
  country: String,
  hobbies: [String]
});



Advantages

✅ Better for large applications

✅ Data reuse

✅ Less duplication

✅ Similar to SQL foreign keys

Examples:

Users ↔ Orders
Users ↔ Posts
Users ↔ Comments
Chat App (Users, Messages)


Profile.find()
.populate("userId");