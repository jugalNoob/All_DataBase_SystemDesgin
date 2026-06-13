Yes. Once you know basic CRUD, interviewers often make the query slightly trickier by combining conditions and operators.

1. Update Adults Who Don't Already Have Status
db.manapis.updateMany(
  {
    age: { $gte: 18 },
    status: { $exists: false }
  },
  {
    $set: { status: "ADULT" }
  }
)
Question
Update only adults whose status field is missing.
2. Increase Salary by 10% for Adults
db.manapis.updateMany(
  {
    age: { $gte: 18 }
  },
  {
    $mul: { salary: 1.10 }
  }
)
Question
Give every adult a 10% salary hike.
3. Increment Login Count
db.manapis.findOneAndUpdate(
  {
    email: "test@gmail.com"
  },
  {
    $inc: {
      loginCount: 1
    }
  },
  {
    returnDocument: "after"
  }
)
Question
Every login should increase the login counter.

Real-world:

Login tracking
Analytics
Usage metrics
4. Delete Inactive Users
db.manapis.deleteMany(
  {
    lastLogin: {
      $lt: new Date("2024-01-01")
    }
  }
)
Question
Delete users who haven't logged in since 2024.
5. Update Multiple Conditions
db.manapis.updateMany(
  {
    age: { $gte: 18 },
    city: "Delhi"
  },
  {
    $set: {
      category: "DELHI_ADULT"
    }
  }
)
Question
Update only Delhi adults.
6. Find and Increment Only if Views < 100
db.manapis.findOneAndUpdate(
  {
    _id: 1,
    views: { $lt: 100 }
  },
  {
    $inc: {
      views: 1
    }
  },
  {
    returnDocument: "after"
  }
)
Question
Stop incrementing after views reach 100.
7. Delete Duplicate Email Records

First find duplicates:

db.manapis.aggregate([
  {
    $group: {
      _id: "$email",
      count: { $sum: 1 }
    }
  },
  {
    $match: {
      count: { $gt: 1 }
    }
  }
])
Question
How would you identify duplicate users?

Very common.

8. Update Nested Field

Document:

{
  name: "Jugal",
  address: {
    city: "Delhi"
  }
}

Query:

db.manapis.updateOne(
  { name: "Jugal" },
  {
    $set: {
      "address.city": "Mumbai"
    }
  }
)
Interview Favorite
How do you update nested objects?
9. Add Element to Array
db.manapis.updateOne(
  { _id: 1 },
  {
    $push: {
      skills: "Node.js"
    }
  }
)

Before:

{
  skills: ["JavaScript"]
}

After:

{
  skills: ["JavaScript", "Node.js"]
}
10. Prevent Duplicate Array Values
db.manapis.updateOne(
  { _id: 1 },
  {
    $addToSet: {
      skills: "Node.js"
    }
  }
)
Difference
$push      → allows duplicates
$addToSet  → prevents duplicates

Very common question.

11. Remove Array Element
db.manapis.updateOne(
  { _id: 1 },
  {
    $pull: {
      skills: "PHP"
    }
  }
)
Question
Remove a value from an array.
12. Upsert (Very Important)
db.manapis.updateOne(
  {
    email: "jugal@gmail.com"
  },
  {
    $set: {
      name: "Jugal"
    }
  },
  {
    upsert: true
  }
)
Question
What if the document does not exist?

Answer:

upsert:true

Update if found.
Insert if not found.
13. Soft Delete (Real Projects)

Instead of:

db.manapis.deleteOne({ _id: 1 })

Use:

db.manapis.updateOne(
  { _id: 1 },
  {
    $set: {
      isDeleted: true
    }
  }
)
Question
How do large applications delete data safely?

Answer:

Soft Delete
14. Find Users With Missing Age
db.manapis.find({
  age: {
    $exists: false
  }
})
Tricky Question
Difference between:

age: null

and

age: { $exists:false }

Answer:

null            → field exists and value is null
$exists:false   → field does not exist
15. Atomic Counter (Most Asked)
db.manapis.findOneAndUpdate(
  { _id: 1 },
  {
    $inc: {
      views: 1
    }
  },
  {
    returnDocument: "after"
  }
)
Question
Why use $inc instead of:

find()
views++
update()

Answer:

$inc is atomic.

No race condition.

Safe for concurrent requests.

This last one is especially important for Node.js backend inte