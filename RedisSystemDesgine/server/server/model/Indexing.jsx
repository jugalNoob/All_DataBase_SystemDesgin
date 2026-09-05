| Index                       | Type                    |
| --------------------------- | ----------------------- |
| `{ name: 1 }`               | Single-field            |
| `{ email: 1 }`              | Single-field / unique   |
| `{ name: 1, email: 1 }`     | Compound                |
| `{ array: 1 }`              | Multikey                |
| `{ "arrayobject.main": 1 }` | Multikey + nested field |



1. Single-field index
ui.index({ name: 1 });

This creates an ascending index on name.

name
 ↓
Index
2. Another single-field index
ui.index({ email: 1 });

This creates a separate index on email.

Since you already have:

email: {
  unique: true
}

Mongoose will also create a unique index for email.

So you generally don't need both:

email: { unique: true }

and

ui.index({ email: 1 });
3. Compound index
ui.index({ name: 1, email: 1 });

This is a compound index.

Conceptually:

name → email

It is useful for queries such as:

db.users.find({
  name: "Ayush",
  email: "abc@gmail.com"
});

Also useful for queries filtering by name.

But it is not equivalent to having two independent indexes.

4. Array index
ui.index({ array: 1 });

Since array is an array field:

array: ["MongoDB", "Node", "React"]

MongoDB creates a multikey index.

For example, it can efficiently query:

db.users.find({
  array: "MongoDB"
});

Conceptually MongoDB indexes the individual array values:

MongoDB
Node
React

This is called a multikey index.

5. Array of objects

Your structure is:

arrayobject: [
  {
    main: "MongoDB",
    school: 10
  },
  {
    main: "Node",
    school: 20
  }
]

You can create an index on the nested field:

ui.index({ "arrayobject.main": 1 });

Notice the quotes around the entire path.

❌ Your version:

ui.createIndex({ arrayobject.main: 1 })

is invalid JavaScript syntax.

In Mongoose:

ui.index({ "arrayobject.main": 1 });

This also becomes a multikey index because arrayobject is an array.

One important correction

You're using:

ui.createIndex(...)

For a Mongoose Schema, normally use:

ui.index(...)

createIndex() is primarily a method you'll encounter on the MongoDB collection/driver side.