1. Find documents where field is null
db.manapis.find({
  age: null
})

⚠️ Important: this can match documents where age is null OR doesn't exist.

Example:

{ name: "Jugal", age: null }  // ✅
{ name: "Rahul" }              // ✅
{ name: "Amit", age: 25 }      // ❌
2. Check only fields that actually contain null

Use $type:

db.manapis.find({
  age: { $type: "null" }
})

This means:

Find documents where age exists and its value is actually null.

3. Check if field exists
db.manapis.find({
  age: { $exists: true }
})

Means:

Does the age field exist?

And:

db.manapis.find({
  age: { $exists: false }
})

Means:

Does the age field NOT exist?

4. Remove fields whose value is null

Suppose:

{
  name: "Jugal",
  age: null,
  country: "India"
}

You can remove age with:

db.manapis.updateMany(
  { age: null },
  { $unset: { age: "" } }
)

But remember: { age: null } can also match missing age fields.

If you want only actual null values, use:

db.manapis.updateMany(
  { age: { $type: "null" } },
  { $unset: { age: "" } }
)

Result:

{
  name: "Jugal",
  country: "India"
}
Easy memory trick
age: null
        ↓
find null OR missing

$type: "null"
        ↓
find ONLY actual null

$exists: true
        ↓
field exists

$exists: false
        ↓
field doesn't exist

$unset
        ↓
remove field

So if your goal is "find and remove only fields that are actually null", the safest pattern is:

db.manapis.updateMany(
  { age: { $type: "null" } },
  { $unset: { age: "" } }
)