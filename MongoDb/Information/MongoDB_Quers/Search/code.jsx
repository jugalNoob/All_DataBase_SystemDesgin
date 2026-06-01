Q Take Your Mongodb Queries to the Next Level ?

Summary of Operators:
$regex: Searches using regular expressions (e.g., names starting with "A").
$text: Full-text search after creating a text index (e.g., searching for "youtube").
$expr: Compares fields using aggregation expressions.
$jsonSchema: Validates documents against a JSON schema.
$mod: Performs modulo operation (e.g., multiples of 4).
$where: Uses JavaScript expressions for custom queries.



✅ MongoDB Query Operators: From Beginner to Pro
🔍 1. Advanced Field Operators


| Operator      | Purpose                                                        |
| ------------- | -------------------------------------------------------------- |
| `$regex`      | Pattern matching (like `LIKE` in SQL)                          |
| `$text`       | Full-text search across one or more fields                     |
| `$expr`       | Use aggregation logic in find queries                          |
| `$jsonSchema` | Validate documents against a defined JSON schema               |
| `$mod`        | Match numbers based on modulo condition (e.g., multiples of 4) |
| `$where`      | Run custom JavaScript logic for advanced filtering             |



MongoDB has multiple types of search, from simple searches to production-level full-text search.

1. Exact Match Search (Most Basic)

Search for an exact value.

db.users.find({
  name: "Jugal"
})

Data:

{
  name: "Jugal"
}

Result:

{
  name: "Jugal"
}

Only exact matches.

2. $regex Search

Pattern matching.

Find names starting with "J".

db.users.find({
  name: /^J/
})

or

db.users.find({
  name: {
    $regex: "^J"
  }
})

Matches:

Jugal
John
James
Case-Insensitive Search
db.users.find({
  name: {
    $regex: "^j",
    $options: "i"
  }
})

Matches:

jugal
Jugal
JUGAL
3. $text Search

Used for searching words in large text.

First create index:

db.posts.createIndex({
  title: "text",
  description: "text"
})

Data:

{
  title: "Learn MongoDB"
}

Search:

db.posts.find({
  $text: {
    $search: "MongoDB"
  }
})

MongoDB searches text-indexed fields.

Multiple Words
db.posts.find({
  $text: {
    $search: "MongoDB Kafka"
  }
})

Finds documents containing those terms.

4. $expr

Compare fields inside documents.

Data:

{
  price: 100,
  cost: 80
}

Query:

db.products.find({
  $expr: {
    $gt: ["$price", "$cost"]
  }
})

Meaning:

price > cost

Returns profitable products.

5. $jsonSchema

Validate document structure.

db.users.find({
  $jsonSchema: {
    required: ["name", "email"]
  }
})

Returns documents that contain:

name
email
6. $mod

Find multiples.

Data:

2
4
6
8
10

Query:

db.users.find({
  age: {
    $mod: [2, 0]
  }
})

Meaning:

age % 2 = 0

Returns even ages.

7. $where

JavaScript-based filtering.

db.users.find({
  $where: function() {
    return this.age > 18;
  }
})

or

db.users.find({
  $where: "this.age > 18"
})
Warning

Very slow.

Most companies avoid $where.

Production Search Types
A. Exact Search
{
  email:"abc@gmail.com"
}

Used for:

Login
User lookup
Order lookup
B. Prefix Search
{
  name:/^Jug/
}

Used for:

Autocomplete
Search suggestions
C. Full Text Search
{
  $text:{
    $search:"mongodb kafka"
  }
}

Used for:

Blogs
Articles
Documentation
D. Multi-Field Search
db.users.find({
  $or:[
    {name:/jugal/i},
    {email:/jugal/i},
    {city:/jugal/i}
  ]
})

Searches multiple fields.

MongoDB Atlas Search (Advanced)

For production systems, many teams use Atlas Search.

Built on Apache Lucene.

Features:

Fuzzy Search
Autocomplete
Ranking
Synonyms
Highlighting

Example:

{
  $search:{
    text:{
      query:"mongodb",
      path:"title"
    }
  }
}

Used by:

E-commerce
Netflix-like search
Job portals
Large SaaS products