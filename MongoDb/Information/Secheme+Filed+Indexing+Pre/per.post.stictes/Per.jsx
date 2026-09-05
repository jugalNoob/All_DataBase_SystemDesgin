🔁 Mongoose pre Middleware — A to Z
🔹 What is pre?

pre means:

Run this function BEFORE 
a Mongoose operation happens

It is called middleware / hook.

🔹 Why pre exists (Purpose)

Some logic must always happen, automatically:

Password hashing

Data normalization

Validation

Security rules

Logging

You should not trust controllers to do this every time.

🔹 Basic Syntax
schema.pre('findOne', function (next) {
  // logic here
  next();
});


schema.pre() → register hook

'save' → event

function() → must NOT be
arrow function

next() → allow 
operation to continue

🔹 What does this mean in pre?

Depends on the hook type 👇

Document middleware
this === current document

Query middleware
this === mongoose query

🔹 TYPES of pre middleware

Mongoose has 3 main categories:

1️⃣ Document Middleware (Most Used)

Runs on single document actions

Supported hooks:

save

validate

remove

deleteOne

🔸 pre('save')

Runs before saving a document.

schema.pre('save', function () {
  console.log('Before save');
});


✅ Use cases:

Hash password

Set timestamps

Normalize data

🔸 Password Hash Example (Real World)
schema.pre('save', async function () {
  if (!this.isModified('password')) return;

  this.password = await bcrypt.hash(this.password, 10);
});

🔸 pre('validate')

Runs before validation.

schema.pre('validate', function () {
  this.email = this.email.toLowerCase();
});

🔸 pre('remove')

Runs before removing document.

schema.pre('remove', function () {
  console.log('User will be deleted');
});

2️⃣ Query Middleware

Runs on queries, not documents.

Supported hooks:

find

findOne

updateOne

deleteOne

findOneAndUpdate

🔸 pre('find')
schema.pre('find', function () {
  this.where({ isDeleted: false });
});


👉 Automatically filters deleted users.

🔸 pre('findOneAndUpdate')
schema.pre('findOneAndUpdate', function () {
  this.set({ updatedAt: new Date() });
});

3️⃣ Aggregate Middleware

Runs before aggregation pipeline.

Hook:

aggregate

schema.pre('aggregate', function () {
  this.pipeline().unshift({ $match: { isDeleted: false } });
});

🔹 Async pre (Two Ways)
Option 1: next()
schema.pre('save', function (next) {
  next();
});

Option 2: Promise (Recommended)
schema.pre('save', async function () {
  await doSomething();
});

🔹 IMPORTANT RULES (Must Remember)
❌ Do NOT use arrow functions
schema.pre('save', () => {}) ❌

✅ Use normal functions
schema.pre('save', function () {}) ✅

❌ Don’t forget isModified
if (!this.isModified('password')) return;


Prevents re-hashing password.

🔹 pre vs post




| Feature     | `pre`  | `post`       |
| ----------- | ------ | ------------ |
| Runs        | Before | After        |
| Can block   | ✅ Yes  | ❌ No         |
| Modify data | ✅ Yes  | ❌ Usually no |



🔹 When to use pre vs methods


| Task                  | Use       |
| --------------------- | --------- |
| Hash password         | `pre`     |
| Validate schema rules | `pre`     |
| Generate JWT          | `methods` |
| Business logic        | `methods` |



🔹 Interview Gold Answer 🎯

“pre middleware enforces automatic logic at the schema level before database operations execute, ensuring security and data consistency.”

🔹 Memory Map 🧠
Document hooks → save, validate, remove
Query hooks    → find, update, delete
Aggregate hook → aggregate

🔹 One-Line Final Summary

pre is for automatic enforcement logic, not user-triggered actions.
