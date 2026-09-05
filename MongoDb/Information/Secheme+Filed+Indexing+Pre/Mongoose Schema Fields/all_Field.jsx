2. ⚙️ Field Options (MOST IMPORTANT IN REAL PROJECTS)
✔ required

Field must exist

name: { type: String, required: true }


👉 If missing → MongoDB throws error

✔ unique

No duplicate values allowed

email: { type: String, unique: true }


👉 Used for:

email
phone
orderId
✔ default

Value used if not provided

isActive: { type: Boolean, default: true }

✔ index

Speeds up queries

email: { type: String, index: true }


👉 Used in search-heavy systems

✔ sparse

Index only if field exists

phone: { type: String, sparse: true }

✔ trim

Removes spaces

name: { type: String, trim: true }

✔ lowercase / uppercase
email: { type: String, lowercase: true }

✔ enum (LIMIT VALUES)
role: {
  type: String,
  enum: ["user", "admin", "seller"]
}


👉 Only allowed values

3. 🔗 Relationship Fields (VERY IMPORTANT)
✔ ObjectId (Reference another collection)
userId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User"
}


👉 Used in:

orders → users
posts → authors
Example:
const OrderSchema = new mongoose.Schema({
  userId: { type: ObjectId, ref: "User" },
  amount: Number
});

4. 🧱 Nested Schema (Embedded Objects)
address: {
  city: String,
  state: String,
  pincode: Number
}


👉 Data stored inside same document

5. 📦 Arrays of Objects
items: [
  {
    productId: String,
    quantity: Number
  }
]

6. 🧠 Validation Fields
✔ min / max (numbers)
age: { type: Number, min: 18, max: 60 }

✔ minlength / maxlength (strings)
password: { type: String, minlength: 6 }

✔ match (regex validation)
email: {
  type: String,
  match: /.+\@.+\..+/
}

7. ⏱ Timestamps (VERY COMMON)

Automatically adds:

createdAt

updatedAt

const schema = new mongoose.Schema(
  {
    name: String
  },
  { timestamps: true }
);


8. 🔐 select (hide fields)

password: { type: String, select: false }


👉 Won’t return in API response

9. 🧾 virtual fields (computed fields)

Not stored in DB

schema.virtual("fullName").get(function () {
  return this.firstName + " " + this.lastName;
});

10. ⚡ schema methods (functions on document)
schema.methods.sayHello = function () {
  return "Hello " + this.name;
};

11. ⚡ schema statics (functions on model)
schema.statics.findByEmail = function (email) {
  return this.findOne({ email });
};

🧠 FULL REAL-WORLD EXAMPLE
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },

  email: { type: String, required: true, unique: true, lowercase: true },

  password: { type: String, required: true, select: false },

  age: { type: Number, min: 18 },

  role: { type: String, enum: ["user", "admin"], default: "user" },

  isActive: { type: Boolean, default: true },

  address: {
    city: String,
    state: String
  },

  orders: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order"
    }
  ]

  
}, {
  timestamps: true
});
