1. What are Schema Types?

Schema Types define the type of data stored in a MongoDB document.

Common Mongoose Schema Types:

String
Number
Boolean
Date
Array
Object
ObjectId
Buffer
Decimal128
Mixed
Map

Example:

const userSchema = new mongoose.Schema({

name:{
 type:String
},

age:{
 type:Number
},

isActive:{
 type:Boolean
},

createdAt:{
 type:Date
}

})
2. What is required?

required makes a field mandatory.

Example:

const userSchema =
new mongoose.Schema({

email:{
 type:String,
 required:true
}

})

Without email:

User.create({})

Result:

ValidationError
email is required
3. What is default?

Provides a default value if no value is given.

Example:

status:{
 type:String,
 default:"active"
}

Insert:

{
name:"Jugal"
}

MongoDB stores:

{
"name":"Jugal",
"status":"active"
}
4. What is unique?

Creates a unique index.

Example:

email:{
 type:String,
 unique:true
}

Allowed:

{
email:"a@gmail.com"
}

Not allowed:

{
email:"a@gmail.com"
}

Important:

unique is NOT validation.

It is a database index rule.

5. What is enum?

Restricts values.

Example:

role:{
 type:String,
 enum:[
 "admin",
 "user"
 ]
}

Allowed:

{
role:"admin"
}

Not allowed:

{
role:"manager"
}
6. What is trim?

Removes extra spaces.

Example:

name:{
 type:String,
 trim:true
}

Input:

"  Jugal  "

Stored:

"Jugal"
7. What is lowercase?

Converts string to lowercase.

Example:

email:{
type:String,
lowercase:true
}

Input:

JUGAL@GMAIL.COM

Stored:

jugal@gmail.com
8. What is uppercase?

Converts string to uppercase.

Example:

code:{
type:String,
uppercase:true
}

Input:

india

Stored:

INDIA
9. What are min and max?

Used for Number validation.

Example:

age:{
type:Number,
min:18,
max:60
}

Allowed:

age:25

Rejected:

age:10
10. What are minLength and maxLength?

Used for String length validation.

Example:

password:{
type:String,
minLength:8,
maxLength:20
}

Allowed:

password:"hello123"

Rejected:

password:"abc"