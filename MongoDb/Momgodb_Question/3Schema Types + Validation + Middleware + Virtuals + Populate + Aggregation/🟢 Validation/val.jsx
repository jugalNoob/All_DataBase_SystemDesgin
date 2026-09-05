🟢 Validation
11. What is Validation?

Validation checks whether data is correct before saving.

Example:

email:{
type:String,
required:true
}

Before MongoDB:

Check data
     |
Valid?
     |
Save
12. Client-side vs Server-side Validation
Client-side

Runs in browser.

Example:

React form:

if(email=="")
{
 alert("Required")
}

Problem:

User can bypass it.

Server-side

Runs on backend.

Example:

Node.js:

if(!email)
{
return res.status(400)
}

More secure.

13. Custom Validation

Create your own rule.

Example:

age:{
type:Number,

validate:{
 validator:function(value){

 return value>=18;

 },

 message:"Age must be 18+"

}

}
14. Async Validation

Validation that needs database/API check.

Example:

Check email already exists:

validate:async function(email){

const user =
await User.findOne({email})

return !user;

}
15. What happens if validation fails?

Mongoose throws:

ValidationError

Example:

try{

await User.create(data)

}
catch(error){

console.log(error.message)

}
16. How to validate email?

Using regex:

email:{
type:String,

match:
[
/^\S+@\S+\.\S+$/,
"Invalid email"
]

}