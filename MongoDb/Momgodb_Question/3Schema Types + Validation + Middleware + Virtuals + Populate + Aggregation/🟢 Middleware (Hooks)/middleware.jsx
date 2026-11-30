🟢 Middleware (Hooks)
17. What is Middleware?

Middleware is a function that runs before or after database operations.

Flow:

Request

 |
Middleware

 |
Database Operation

Examples:

Password hashing

Logging

Validation


18. Pre vs Post Middleware


Pre Middleware

Runs BEFORE operation.

Example:

Before save

hash password

save user


Post Middleware

Runs AFTER operation.

Example:

User saved

send email


19. What is pre('save')?

Runs before saving document.

Example:

userSchema.pre(
"save",
function(next){

console.log("Before save")

next();

})

Common use:

bcrypt password hashing

Example:

userSchema.pre(
"save",
async function(next){

this.password =
await bcrypt.hash(
this.password,
10
)

next();

})



20. What is post('save')?

Runs after saving.

Example:

userSchema.post(
"save",
function(doc){

console.log(
"User created",
doc.email
)

})

Use:

Send welcome email
Logging


21. What is pre('find')?

Runs before find query.

Example:

userSchema.pre(
"find",
function(){

console.log(
"Finding users"
)

})
22. Why use Middleware?

Common backend uses:

Password hashing

Plain password

      |
pre save
      |
bcrypt hash
      |
MongoDB

Audit logs

Update user

      |
Middleware
      |
Create log


23. Can middleware modify data?

Yes.

Example:

userSchema.pre(
"save",
function(next){

this.name =
this.name.toUpperCase();

next();

})

Input:

jugal
close
Stored:

JUGAL