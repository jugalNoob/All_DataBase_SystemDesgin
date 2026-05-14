| Feature                | `methods`                                            | `statics`                                    | `pre`                                                             | `post`                                                         |
| ---------------------- | ---------------------------------------------------- | -------------------------------------------- | ----------------------------------------------------------------- | -------------------------------------------------------------- |
| **Definition**         | Functions that work on **individual document**       | Functions that work on **model/collection**  | Middleware that runs **before a DB operation**                    | Middleware that runs **after a DB operation**                  |
| **Called on**          | Document (`user.method()`)                           | Model (`User.method()`)                      | Document or Query depending on hook                               | Document or Query depending on hook                            |
| **`this` refers to**   | The document                                         | The model                                    | The document/query                                                | The document/query                                             |
| **Can modify data?**   | ✅ Yes                                                | ❌ Usually no                                 | ✅ Yes                                                             | ❌ No (already done)                                            |
| **Use case**           | User-specific logic                                  | Collection-level logic                       | Validation, password hash, auto fields                            | Logging, notifications, analytics                              |
| **When to use**        | Operations related to one row                        | Operations that query many rows              | Before saving/updating/deleting                                   | After saving/updating/deleting                                 |
| **Examples**           | `user.comparePassword()`, `user.generateToken()`     | `User.findAdmins()`, `User.countUsers()`     | `userSchema.pre('save', ...)`, `userSchema.pre('updateOne', ...)` | `userSchema.post('save', ...)`, `userSchema.post('find', ...)` |
| **Arrow function?**    | ❌ use `function(){}`                                 | ❌ use `function(){}`                         | ❌ use `function(){}`                                              | ❌ use `function(){}`                                           |
| **Can return value?**  | ✅ Yes                                                | ✅ Yes                                        | ❌ next()                                                          | ❌ result is already saved                                      |
| **Order of execution** | N/A                                                  | N/A                                          | Runs **before DB operation**                                      | Runs **after DB operation**                                    |
| **Common mistakes**    | Using arrow function, writing collection-level logic | Using arrow, writing document-specific logic | Modifying data asynchronously without next()                      | Trying to modify doc, not handling errors                      |



🔥 Examples
1️⃣ Methods (Document-level)
userSchema.methods.isAdmin = function() {
  return this.role === 'admin';
}

const user = await User.findOne()
user.isAdmin() // true or false

2️⃣ Statics (Model-level)
userSchema.statics.findAdmins = function() {
  return this.find({ role: 'admin' })
}

const admins = await User.findAdmins()

3️⃣ Pre Hook
userSchema.pre('save', async function(next) {
  if(this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 10)
  }
  next()
})


✅ Runs before saving
✅ Can modify this data

4️⃣ Post Hook
userSchema.post('save', function(doc) {
  console.log('User saved:', doc.email)
})


✅ Runs after saving
✅ Can access saved document, but cannot modify it

🧠 Quick Interview Tips


| Question                                 | Answer                                                                                 |
| ---------------------------------------- | -------------------------------------------------------------------------------------- |
| Difference between methods & statics?    | Methods → document-level, Statics → model-level                                        |
| Difference between pre & post?           | Pre → before DB operation (can modify data), Post → after DB operation (cannot modify) |
| Why not use arrow functions in Mongoose? | Arrow functions do not bind `this`, which breaks document/model reference              |
| When to use statics over methods?        | When the logic involves multiple documents / queries / collection-level actions        |
| When to use post over pre?               | For side effects after DB operation (logging, notifications, analytics)                |



| Question                                 | Answer                                                                                 |
| ---------------------------------------- | -------------------------------------------------------------------------------------- |
| Difference between methods & statics?    | Methods → document-level, Statics → model-level                                        |
| Difference between pre & post?           | Pre → before DB operation (can modify data), Post → after DB operation (cannot modify) |
| Why not use arrow functions in Mongoose? | Arrow functions do not bind `this`, which breaks document/model reference              |
| When to use statics over methods?        | When the logic involves multiple documents / queries / collection-level actions        |
| When to use post over pre?               | For side effects after DB operation (logging, notifications, analytics)                |
