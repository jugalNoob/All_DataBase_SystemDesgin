Example:

const userSchema = new mongoose.Schema({
  name: { type: String },
  age: { type: Number },
  isActive: { type: Boolean }
});

2️⃣ required — Mandatory Field

Ensures a field must exist when creating a document.

Can be boolean true/false or a function that returns boolean.

Example:

const userSchema = new mongoose.Schema({
  name: { type: String, required: true }, // Must exist
  email: { type: String, required: [true, 'Email is required'] } // Custom error message
});


If you try to save a document without name or email, Mongoose will throw a validation error.

3️⃣ default — Default Value

Provides a value if none is supplied when creating the document.

Can be a value or a function returning a value.

Example:

const userSchema = new mongoose.Schema({
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});


If you create a new user without isActive, it will automatically be true.

4️⃣ unique — Unique Constraint

Ensures no two documents have the same value for this field.

Note: MongoDB enforces this via indexes, not application-level check.

Example:

const userSchema = new mongoose.Schema({
  email: { type: String, unique: true }
});


Trying to insert a duplicate email will fail.

5️⃣ enum — Allowed Values

Restrict the field to a set of predefined values.

Example:

const userSchema = new mongoose.Schema({
  role: { type: String, enum: ['user', 'admin', 'moderator'], default: 'user' }
});


Only 'user', 'admin', 'moderator' are valid.

6️⃣ min / max — Numeric Constraints

Limits numeric values for Number type.

Example:

const userSchema = new mongoose.Schema({
  age: { type: Number, min: 18, max: 65 }
});


Mongoose will throw a validation error if age < 18 or age > 65.

7️⃣ match — Regex Validation (for strings)

Ensures string matches a regular expression.

Example:

const userSchema = new mongoose.Schema({
  email: { type: String, match: /.+\@.+\..+/ }
});


Validates proper email format.

8️⃣ ref — Reference to Another Collection

Used with ObjectId for population.

Example:

const postSchema = new mongoose.Schema({
  title: String,
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});


Later you can do .populate('author') to get full user data.

9️⃣ select — Include/Exclude Field by Default

Whether field is returned by default in queries.

Example:

const userSchema = new mongoose.Schema({
  password: { type: String, select: false } // hide password
});


Querying User.find() won’t return password unless explicitly requested.

10️⃣ immutable — Cannot Change After Creation

Field cannot be updated after creation.

Example:

const userSchema = new mongoose.Schema({
  createdAt: { type: Date, default: Date.now, immutable: true }
});


Once set, createdAt cannot be modified.

11️⃣ sparse — Sparse Index

Only indexes documents that have the field.

Useful with unique fields that may be missing in some documents.

Example:

email: { type: String, unique: true, sparse: true }

12️⃣ trim / lowercase / uppercase — String Modifiers

trim: removes whitespace

lowercase / uppercase: converts string automatically

Example:

const userSchema = new mongoose.Schema({
  email: { type: String, lowercase: true, trim: true }
});


Converts " EXAMPLE@MAIL.com " → "example@mail.com"


✅ Key Takeaways

type → data type

required → must exist

default → fallback value

unique → no duplicates

enum → only certain values allowed

min/max → numeric range

match → regex validation

ref → reference another collection

immutable → cannot change after creation

select → hide/include field in queries