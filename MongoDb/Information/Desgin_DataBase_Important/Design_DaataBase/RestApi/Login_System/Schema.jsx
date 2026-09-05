const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true } // hashed password
});

userSchema.index({ email: 1 }, { unique: true });
userSchema.index({ name: 1 });

⚡ Why this is correct

Login flow:

1. email index → fast user fetch

2. password check in memory (bcrypt compare)


👉 Only ONE index used




✅ Good design

1 unique index (email)

optional search index (name)

password never indexed

🧠 Final memory rule

👉 “Index fields you search, NOT fields you verify.”


email → search ✔

name → search ✔

password → verify ❌ (never index)