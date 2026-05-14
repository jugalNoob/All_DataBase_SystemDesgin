✅ 4. Unique Index
userSchema.index({ email: 1 }, { unique: true });


✔ Perfect

👉 Ensures:

No duplicate users

Fast lookup for login

⚠️ Scaling tip:

Always index login fields (email, username)