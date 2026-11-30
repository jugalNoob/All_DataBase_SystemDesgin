🟢 Virtuals
24. What is a Virtual?

A virtual field is a calculated field
that is NOT stored in MongoDB.

Example:

Database:

{
"firstName":"Jugal",
"lastName":"Sharma"
}

Virtual:

userSchema.virtual(
"fullName"
)
.get(function(){

return this.firstName+
" "+
this.lastName;

})

Output:

{
"firstName":"Jugal",
"lastName":"Sharma",
"fullName":"Jugal Sharma"
}
25. Why use Virtuals?

Used for:

Calculated values
Formatting data
Combining fields

Examples:

fullName
profileURL
age calculation



26. Virtual vs Actual Field
Virtual	Actual Field
Not stored	Stored
Calculated	Saved
No database space	Uses storage
Faster changes	Requires update


27. Can Virtuals be stored?

No.

Virtuals exist only in application memory.