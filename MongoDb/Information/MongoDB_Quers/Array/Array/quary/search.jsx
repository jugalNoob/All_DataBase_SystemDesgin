hey look similar, but they behave differently.

Sample Data
{ name: "A", hobbies: ["roboot", "firewall"] }

{ name: "B", hobbies: ["firewall", "roboot"] }

{ name: "C", hobbies: ["roboot", "firewall", "coding"] }

{ name: "D", hobbies: ["roboot"] }
$eq
db.manapis.find({
  hobbies: {
    $eq: ["roboot", "firewall"]
  }
})

This matches only documents where the array is exactly:

["roboot", "firewall"]

Same values, same order, same length.

Matches
{ name: "A", hobbies: ["roboot", "firewall"] }
Does NOT Match
["firewall", "roboot"]          // order changed
["roboot", "firewall", "coding"] // extra item
["roboot"]                      // missing item
$all
db.manapis.find({
  hobbies: {
    $all: ["roboot", "firewall"]
  }
})

This means:

"Find documents whose hobbies contain BOTH roboot and firewall."

Order does not matter, and extra elements are allowed.

Matches
{ name: "A", hobbies: ["roboot", "firewall"] }

{ name: "B", hobbies: ["firewall", "roboot"] }

{ name: "C", hobbies: ["roboot", "firewall", "coding"] }
Does NOT Match
{ name: "D", hobbies: ["roboot"] }

because "firewall" is missing.

Interview Shortcut
$eq
hobbies === ["roboot", "firewall"]

Exact array match.

$all
hobbies includes "roboot"
AND
hobbies includes "firewall"

Contains all specified values, regardless of order or additional items.

Real-world Example

Find users who have both required skills:

db.users.find({
  skills: {
    $all: ["Node.js", "MongoDB"]
  }
})

This is a common use case for $all.

Use $eq only when you need the entire array to match exactly. Use $all when you need to verify that certain values are present in the array.