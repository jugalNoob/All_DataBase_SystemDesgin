1. required

The field must have a value.

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  }

  ,
  passwors:{type:string , select:false}
});

❌ Invalid

{}

✅ Valid

{
  "name": "Jugal"
}
2. minlength

Minimum number of characters.

name: {
  type: String,
  minlength: 3
}

❌ "Jo"

✅ "Jugal"

3. maxlength

Maximum number of characters.

name: {
  type: String,
  maxlength: 20
}

❌ "ThisNameIsVeryVeryLong"

✅ "Jugal"

4. min

Minimum value for numbers.

age: {
  type: Number,
  min: 18
}

❌ 15

✅ 22

5. max

Maximum value for numbers.

age: {
  type: Number,
  max: 60
}

❌ 75

✅ 30

6. enum

Allows only specific values.

gender: {
  type: String,
  enum: ["Male", "Female", "Other"]
}

❌ "Unknown"

✅ "Male"

7. match

Checks using a regular expression.

email: {
  type: String,
  match: /^\S+@\S+\.\S+$/
}

❌ "abc.com"

✅ "abc@gmail.com"

8. unique

Creates a unique index so duplicate values are not allowed.

email: {
  type: String,
  unique: true
}

❌

abc@gmail.com
abc@gmail.com

✅

abc@gmail.com
xyz@gmail.com

Note: unique is not a Mongoose validator. It creates a MongoDB unique index.

9. default

Provides a default value.

isActive: {
  type: Boolean,
  default: true
}

If not provided:

{
  "isActive": true
}
10. trim

Removes spaces at the beginning and end.

name: {
  type: String,
  trim: true
}

Input

"  Jugal  "

Stored

"Jugal"
11. lowercase

Converts to lowercase.

email: {
  type: String,
  lowercase: true
}

Input

ABC@GMAIL.COM

Stored

abc@gmail.com
12. uppercase

Converts to uppercase.

country: {
  type: String,
  uppercase: true
}

Input

india

Stored

INDIA
13. validate (Custom Validation)

Write your own validation logic.

age: {
  type: Number,
  validate: {
    validator: function(value) {
      return value >= 18;
    },
    message: "Age must be at least 18"
  }
}

❌ 16

✅ 22

14. Async Custom Validation

Useful for checking values from a database or API.

email: {
  type: String,
  validate: {
    validator: async function(value) {
      return value.endsWith("@gmail.com");
    },
    message: "Only Gmail addresses are allowed"
  }
}

❌ abc@yahoo.com

✅ abc@gmail.com

15. Array Validation
skills: {
  type: [String],
  validate: {
    validator: arr => arr.length > 0,
    message: "At least one skill is required"
  }
}

❌ []

✅ ["Node.js"]

Complete Example
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: 3,
    maxlength: 20,
    trim: true
  },

  age: {
    type: Number,
    min: 18,
    max: 60
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    match: /^\S+@\S+\.\S+$/
  },

  gender: {
    type: String,
    enum: ["Male", "Female", "Other"]
  },

  isActive: {
    type: Boolean,
    default: true
  }
});