| MongoDB | JavaScript   |
| ------- | ------------ |
| `$map`  | `.map()`     |
| `$$h`   | `item`       |
| `input` | array        |
| `in`    | return value |



Good — $map is one of the most powerful 
aggregation transformation operators in MongoDB.
 Let’s break it properly so you really understand
  it, not just memorize it.



🧠 What is $map?

👉 $map is used to transform each
 element of an array into a new value

Think of it like JavaScript:


array.map(item => transform(item))

⚙️ MongoDB Syntax
{
  $map: {
    input: <array>,
    as: "variableName",
    in: <expression>
  }

}

🔥 Simple analogy

MongoDB	JavaScript


$map	.map()

input	array

as	element variable

in	return logic


📦 Example 1: Basic transformation
Data:
{
  "name": "Jugal",
  "scores": [10, 20, 30]
}

Query:
db.students.aggregate([
  {
    $project: {
      doubledScores: {
        $map: {
          input: "$scores",
          as: "s",
          in: { $multiply: ["$$s", 2] }
        }
      }
    }
  }
])

Output:
{
  "doubledScores": [20, 40, 60]
}

🧠 Important concept: $$

👉 $$s = variable inside $map

$ → field reference

$$ → variable reference


📦 Example 2: Convert array of objects
Data:
{
  "items": [
    { "name": "pen", "price": 10 },
    { "name": "book", "price": 50 }
  ]
}

Query:
db.orders.aggregate([
  {
    $project: {
      itemNames: {
        $map: {
          input: "$items",
          as: "item",
          in: "$$item.name"
        }
      }
    }
  }
])

Output:
{
  "itemNames": ["pen", "book"]
}

🔥 Example 3: Add calculated field inside array
db.orders.aggregate([
  {
    $project: {
      itemsWithTax: {
        $map: {
          input: "$items",
          as: "item",
          in: {
            name: "$$item.name",
            priceWithTax: { $multiply: ["$$item.price", 1.18] }
          }
        }
      }
    }
  }
])

🧠 Why $map is powerful

It is used when you need:

✔ transform array
✔ enrich data
✔ calculate values inside arrays
✔ reshape nested documents

⚡ Real-world use cases
🛒 E-commerce
add tax to items
calculate discounts per product
📊 Analytics
transform logs
normalize event data
💬 Chat apps
modify message arrays
add metadata per message
🔥 $map vs $unwind


| Feature  | $map         | $unwind             |
| -------- | ------------ | ------------------- |
| Output   | array        | flattened documents |
| Purpose  | transform    | explode             |
| Use case | modify array | join/flatten data   |
