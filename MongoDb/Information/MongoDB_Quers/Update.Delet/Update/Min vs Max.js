$min and $max compare the current value with the new value before updating.

$min

Update only if the new value is smaller than the current value.

Document
{
  name: "Phone",
  price: 1000
}
Query
db.products.updateOne(
  { name: "Phone" },
  {
    $min: { price: 500 }
  }
)

MongoDB compares:

Current price = 1000
New price     = 500

Since 500 < 1000, update happens.

Result:

{
  name: "Phone",
  price: 500
}
Another Example

Current document:

{
  name: "Phone",
  price: 500
}

Query:

db.products.updateOne(
  { name: "Phone" },
  {
    $min: { price: 800 }
  }
)

Compare:

Current = 500
New     = 800

Since 800 is not smaller, nothing changes.

Result:

{
  name: "Phone",
  price: 500



  :::::::::::::::: ---------------------------:::::::::::::::::::::::::



  $max

Update only if the new value is greater than the current value.

Document
{
  name: "Student",
  score: 80
}
Query
db.students.updateOne(
  { name: "Student" },
  {
    $max: { score: 95 }
  }
)

Compare:

Current score = 80
New score     = 95

Since 95 > 80, update happens.

Result:

{
  name: "Student",
  score: 95
}
Another Example

Current:

{
  score: 95
}

Query:

db.students.updateOne(
  {},
  {
    $max: { score: 90 }
  }
)

Compare:

Current = 95
New     = 90

Since 90 is not greater, nothing changes.