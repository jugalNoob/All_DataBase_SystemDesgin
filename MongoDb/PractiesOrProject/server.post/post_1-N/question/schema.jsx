import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  product: { type: String, required: true }
});


export const orders= mongoose.model("Order", orderSchema);




| Part     | Meaning                    |
| -------- | -------------------------- |
| Schema   | Structure of data          |
| ObjectId | Reference ID               |
| ref      | Link to another collection |
| required | Validation                 |
| model    | Collection handler         |

🔍 Line-by-Line Explanation
1️⃣ Create Schema
const orderSchema = new mongoose.Schema({ ... });


👉 Defines structure of Order documents
👉 Like a table schema in SQL

2️⃣ userId Field (MOST IMPORTANT 🔥)
userId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
  required: true
}

🔹 type: ObjectId

👉 Stores MongoDB _id of another document

Example:

"userId": "69c1005ea944681241e13fdf"

🔹 ref: "User"

👉 Tells Mongoose:

“This ObjectId belongs to User collection”

🔥 This enables:

.populate("userId")

🔹 required: true

👉 Order cannot exist without a user

3️⃣ product Field
product: { type: String, required: true }


👉 Simple field
👉 Stores product name (e.g., "iphone")

4️⃣ Model Creation
export const orders = mongoose.model("Order", orderSchema);


👉 Creates MongoDB collection

Model name: "Order"
Collection: "orders" (auto plural)


👉 Now you can:

orders.create()
orders.find()
orders.deleteOne()

🧠 Big Concept (VERY IMPORTANT)
🔥 This is a RELATIONSHIP
User (1)  --------->  (Many) Orders

Example Data:
User Collection
{
  "_id": "U1",
  "name": "Jugal"
}

Orders Collection
{
  "_id": "O1",
  "userId": "U1",
  "product": "iphone"
}

⚡ What ref Actually Does

Without ref:

userId = "U1"  // just an ID


With ref:

orders.find().populate("userId")


👉 MongoDB returns:

{
  "product": "iphone",
  "userId": {
    "_id": "U1",
    "name": "Jugal"
  }
}


🔥 This is like SQL JOIN

🚀 Real-World Example

Think:

User → Amazon account
Orders → purchases

👉 One user buys many products

⚡ Interview One-Liner
ObjectId + ref → creates relationship between collections
populate() → performs join

🔥 Advanced Tip (Production)

Add index:

orderSchema.index({ userId: 1 });


👉 Faster queries:

orders.find({ userId })
