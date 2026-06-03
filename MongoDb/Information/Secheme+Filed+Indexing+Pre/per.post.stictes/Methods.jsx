Great 👍
Let’s do Mongoose methods A-to-Z in very easy
 English, with examples, use-cases, mistakes,
  and interview points.

📌 What are methods in Mongoose?
👉 methods are functions that belong to ONE document (one row)

In simple words:

methods = actions you can do on a single record

🧠 Real-life example

Think about one user:

check password

generate token

update last login

These actions belong to that user only.

➡️ That’s why we use methods

🧩 Syntax of methods
schema.methods.methodName = function () {
  // this = current document
}


⚠️ Never use arrow function (=>)

🔥 Basic Example

userSchema.methods.sayHello = function () {

  return `Hello ${this.name}`
}


Usage:

const user = await User.findOne()
user.sayHello()

🧠 What does this mean in methods?
this === current document


Example:

{
  name: "Rahul",
  email: "rahul@gmail.com"
}


this.email → "rahul@gmail.com"

🆚 Methods vs Statics (Quick recap)


| Feature     | methods         | statics          |
| ----------- | --------------- | ---------------- |
| Works on    | One document    | Whole collection |
| Called as   | `user.method()` | `User.method()`  |
| Uses `this` | document        | model            |
| Example     | check password  | find users       |



✅ When SHOULD you use methods?

Use methods when logic is:

about one document

uses document fields

user-specific action

🧠 Common Use-Cases (MOST IMPORTANT)

1️⃣ Password comparison (MOST USED)


userSchema.methods.comparePassword = function (password) {
  return bcrypt.compare(password, this.password)
}


Usage:

const user = await User.findOne({ email })
const isMatch = await user.comparePassword(password)

2️⃣ Generate JWT Token


userSchema.methods.generateAccessToken = function () {
  return jwt.sign(
    { userId: this._id, email: this.email },
    process.env.JWT_SECRET,
    { expiresIn: '15m' }
  )
}


Usage:

user.generateAccessToken()

3️⃣ Hide sensitive data
userSchema.methods.toJSON = function () {
  const obj = this.toObject()
  delete obj.password
  return obj
}


Automatically hides password in response.

4️⃣ Check role / permission
userSchema.methods.isAdmin = function () {
  return this.role === 'admin'
}


Usage:

if (user.isAdmin()) { ... }

5️⃣ Update last login
userSchema.methods.updateLastLogin = function () {
  this.lastLogin = new Date()
  return this.save()
}

🧠 Advanced but Useful Methods
6️⃣ Account lock logic
userSchema.methods.isLocked = function () {
  return this.lockUntil && this.lockUntil > Date.now()
}

7️⃣ Verify email / OTP
userSchema.methods.verifyOtp = function (otp) {
  return this.otp === otp
}

🚫 Common Mistakes (IMPORTANT)
❌ Using arrow function
schema.methods.test = () => {} ❌


this will break.

❌ Writing heavy DB queries in methods
this.find() ❌


Use statics instead.

❌ Logic in controller instead of model

Bad:

if (bcrypt.compare(...)) {}


Good:

user.comparePassword()

🧠 Best Practice Pattern (Production)
// user.model.js
userSchema.methods.comparePassword = ...
userSchema.methods.generateAccessToken = ...

// controller
const user = await User.findOne({ email })
if (!await user.comparePassword(password)) throw Error()

🧪 Interview Questions & Answers
❓ What are methods in Mongoose?

Methods are document-level functions that operate on individual records.

❓ When to use methods vs statics?

Use methods for single document logic, statics for collection-level logic.

❓ Why not arrow function?

Arrow functions don’t bind this to the document.

🏁 Final Golden Rules
One document logic → methods
Multiple documents logic → statics
Before save logic → pre
After save logic → post

✅ One-Line Summary

Methods in Mongoose are used to define reusable actions on individual documents.

If you want next:

full User schema (methods + statics + hooks)

real auth flow

refresh token logic

interview cheat sheet