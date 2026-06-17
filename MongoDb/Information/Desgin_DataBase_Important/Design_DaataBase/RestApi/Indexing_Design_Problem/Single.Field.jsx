🧠 1. Types of indexes in your code

✅ 1. Single-field index

userSchema.index({ email: 1 }, { unique: true });

userSchema.index({ date: -1 });

✔ Meaning:

Works on ONE field only

Fast for queries like:

find({ email: "a@gmail.com" })

find().sort({ date: -1 })