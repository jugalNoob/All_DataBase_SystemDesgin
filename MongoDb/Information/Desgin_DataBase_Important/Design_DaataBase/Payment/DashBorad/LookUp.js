Your idea is correct, but several field/collection names are mixed up. With your schemas, I would write the payment queries like this.

First, understand your two collections

You have:

users
 └── _id
      ↑
      │ userId
      │
payments

Your Payment.userId references:

ref: "Usermessage"

but your actual model is:

mongoose.model("User", usersSchema)

So this should normally be:

userId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
  required: true
}

Also, your payment collection is probably MongoDB's payments, and your user collection is probably users.

1. Check payment with user information

Your $lookup is almost correct.

db.payments.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "userId",
      foreignField: "_id",
      as: "user"
    }
  }
])

This gives:

payments
   │
   │ userId
   ▼
users
   │
   │ _id
   ▼
user information

If you want the result to show the user as an object instead of an array:

db.payments.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "userId",
      foreignField: "_id",
      as: "user"
    }
  },
  {
    $unwind: "$user"
  }
])

Then you can get:

{
  amount: 5000,
  status: "SUCCESS",
  user: {
    name: "Jugal",
    email: "jugal@gmail.com"
  }
}
2. Last 5 payments

Your query:

db.payments.find({}).sort({ amount: -1 }).limit(5)

does not mean last 5 payments.

It means:

Give me the 5 payments with the largest amount.

Largest 5 payments
db.payments
  .find({})
  .sort({ amount: -1 })
  .limit(5)
Latest 5 payments

Because you have:

timestamps: true

you have createdAt.

So:

db.payments
  .find({})
  .sort({ createdAt: -1 })
  .limit(5)

That's the correct query for latest 5 payments.

3. Check pending payments

Correct:

db.payments.find({
  status: "PENDING"
})

You can also count them:

db.payments.countDocuments({
  status: "PENDING"
})
4. Small and large payments

You wrote:

payment.db.find({
  age: {
    $gte: 10000
  }
})

But your Payment schema doesn't have age.

You have:

amount

So use:

Payments ≥ ₹10,000
db.payments.find({
  amount: {
    $gte: 10000
  }
})
Payments ≤ ₹10,000
db.payments.find({
  amount: {
    $lte: 10000
  }
})
Payments between ₹1,000 and ₹10,000
db.payments.find({
  amount: {
    $gte: 1000,
    $lte: 10000
  }
})
5. Failed payments

Your schema says:

enum: [
  "PENDING",
  "SUCCESS",
  "FAILED",
  "REFUNDED"
]

So this:

status: "FAILS"

is wrong.

Use:

db.payments.find({
  status: "FAILED"
})

Count:

db.payments.countDocuments({
  status: "FAILED"
})
6. Successful payments

Correct:

db.payments.find({
  status: "SUCCESS"
})

Count successful payments:

db.payments.countDocuments({
  status: "SUCCESS"
})
7. How many times has a user paid?

This is where your schema has a problem.

You have:

countpay: {
  type: Number,
  unique: true,
  default: 0
}

unique: true is not appropriate for a payment count.

Imagine:

Jugal    countpay = 5
Rahul    countpay = 5
Amit     countpay = 5

These should be allowed.

But unique: true creates a unique index, meaning MongoDB can reject duplicate values.

So change it to:

countpay: {
  type: Number,
  default: 0
}