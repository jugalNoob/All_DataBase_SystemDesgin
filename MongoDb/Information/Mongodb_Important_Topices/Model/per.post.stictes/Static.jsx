📌 What is static in Mongoose?
👉 static means: a function that belongs to the MODEL, not a single document

In simple words:

Static = Model-level function


🧠 Think Like This
Real life example:

School = Model

Student = Document



| Type      | Example                         |
| --------- | ------------------------------- |
| `methods` | “This student’s age”            |
| `statics` | “Find all students in class 10” |



🔥 Basic Example
❌ Without static (bad practice)
User.find({ isAdmin: true })


Logic is scattered everywhere ❌

✅ With static (best practice)
userSchema.statics.findAdmins = function () {
  return this.find({ isAdmin: true })
}


Usage:

const admins = await User.findAdmins()


✔ Clean
✔ Reusable
✔ Professional

🧩 Syntax of static
schema.statics.functionName = function () {
  // this === Model
}

🧠 What does this mean in static?
userSchema.statics.findAll = function () {
  return this.find()
}


Here:

this === User   // model


NOT document ❌

🆚 Static vs Methods (IMPORTANT)



| Feature     | `methods`     | `statics`        |
| ----------- | ------------- | ---------------- |
| Belongs to  | Document      | Model            |
| Called on   | `user.save()` | `User.find()`    |
| Uses `this` | document      | model            |
| Use case    | user-specific | collection-level |




🔍 Example to understand clearly
methods (document-specific)
userSchema.methods.isPasswordMatch = function (password) {
  return bcrypt.compare(password, this.password)
}


Usage:

const user = await User.findOne({ email })
user.isPasswordMatch('1234')

statics (collection-level)
userSchema.statics.findByEmail = function (email) {
  return this.findOne({ email })
}


Usage:

User.findByEmail('test@gmail.com')

🧠 When SHOULD you use static?

✅ Use static when:

Query involves many documents

Logic is common

Function does NOT depend on a single user

Examples:

✔ find users
✔ count records
✔ login helper
✔ pagination
✔ analytics

🔥 Advanced Static Examples
1️⃣ Login static
userSchema.statics.login = async function (email, password) {
  const user = await this.findOne({ email })

  if (!user) throw new Error('User not found')

  const isMatch = await bcrypt.compare(password, user.password)
  if (!isMatch) throw new Error('Wrong password')

  return user
}


Usage:

const user = await User.login(email, password)

2️⃣ Pagination static
userSchema.statics.paginate = function (page = 1, limit = 10) {
  const skip = (page - 1) * limit
  return this.find().skip(skip).limit(limit)
}

3️⃣ Count static
userSchema.statics.countAdmins = function () {
  return this.countDocuments({ isAdmin: true })
}

🧠 Why static is IMPORTANT (Big Picture)
❌ Without static

Duplicate queries

Messy controllers

Hard to change later

✅ With static

Business logic inside model

Cleaner controllers

Easy to test

Scalable

🏗 Recommended Folder Pattern
models/
 └── user.model.js   ← statics live here
controllers/
 └── user.controller.js

🧪 Interview Question & Answer
❓ What is static in Mongoose?

Static methods are model-level functions used to perform operations on the entire collection rather than a single document.

❓ Difference between methods and statics?

Methods work on individual documents, statics work on the model itself.

❌ Common Mistakes

🚫 Using static for document logic
🚫 Using arrow function (=>) ❌ (breaks this)
🚫 Writing DB queries in controllers

✅ Correct Way (Golden Rule)
Document logic → methods
Collection logic → statics

🏁 Final One-Line Summary

Static in Mongoose is used to create reusable model-level functions for database operations on collections.

If you want next:

pre vs post middleware

methods + statics combined

JWT in methods vs statics

real production user model