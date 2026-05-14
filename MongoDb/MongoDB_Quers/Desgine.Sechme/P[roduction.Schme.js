const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({

  name:{
    type:String,
    trim:true
  },

  email:{
    type:String,
    unique:true,
    required:true
  },

  password:{
    type:String,
    required:true
  },

  age:{
    type:Number,
    min:18,
    max:100,
    default:18
  },

  productInfo:[
    {
      phone:String,
      time:{
        type:Date,
        default:Date.now
      },
      product:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Product"
      },
      price:Number
    }
  ]

})

module.exports = mongoose.model("User",userSchema)


3️⃣ Example Stored Document
{
  "name": "Jugal",
  "email": "jugal@gmail.com",
  "password": "hashedPassword",
  "age": 25,
  "productInfo":[
    {
      "phone":"iPhone",
      "price":4578,
      "time":"2026-03-12T10:00:00",
      "product":"65ff123abc"
    }
  ]
}

4️⃣ Separate Product Schema (Better Design)

In e-commerce, products are usually stored separately.

const productSchema = new mongoose.Schema({

  name:String,
  price:Number,
  category:String,
  description:String,
  createdAt:{
    type:Date,
    default:Date.now
  }

})

module.exports = mongoose.model("Product",productSchema)

5️⃣ Scalable E-commerce Database Design
Users Collection
   │
   ├── user profile
   └── order references

Products Collection
   │
   ├── name
   ├── price
   └── category

Orders Collection
   │
   ├── userId
   ├── productId
   └── price


This is better for scaling.

6️⃣ Indexing (Important for E-commerce)

Create indexes for performance:

db.users.createIndex({email:1})
db.products.createIndex({name:"text"})
db.orders.createIndex({userId:1})

7️⃣ Interview Tip ⭐

In interviews they expect 3 collections:

Users
Products
Orders


Not embedding everything in one document.

✅ If you want, I can also show a complete scalable e-commerce database design (Users + Products + Orders + Cart + Payments) with an ASCII architecture diagram that is very impressive in backend interviews.