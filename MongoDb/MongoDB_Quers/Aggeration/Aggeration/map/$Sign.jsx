🧠 Meaning of $ vs $$
🔵 $ = field reference (document field)

👉 Used to access database fields

Example:
"$age"


Means:

“Take value of age field from document”

🟡 $$ = variable reference (aggregation variable)

👉 Used for variables inside aggregation operators like $map, $filter, $reduce

🚀 Simple rule
Symbol	Meaning	Example
$	document field	$price, $age
$$	variable inside operator	$$item, $$value
📦 Example 1: $map
{
  $map: {
    input: "$scores",
    as: "s",
    in: { $multiply: ["$$s", 2] }
  }
}

🧠 What is happening?
Step-by-step:
1. $scores

👉 comes from database field

scores: [10, 20, 30]

2. as: "s"

👉 creates variable s

But MongoDB stores it as:

$$s

3. $$s

👉 means:

“current item in loop”

4. result:
[20, 40, 60]

⚡ JavaScript equivalent
scores.map(s => s * 2)

MongoDB	JavaScript
$scores	array
$$s	s variable
📦 Example 2: $reduce
{
  $reduce: {
    input: "$numbers",
    initialValue: 0,
    in: { $add: ["$$value", "$$this"] }
  }
}

🧠 Meaning:
Variable	Meaning
$$value	accumulator (sum so far)
$$this	current element
JavaScript equivalent:
numbers.reduce((value, thisItem) => value + thisItem, 0)

📦 Example 3: $filter
{
  $filter: {
    input: "$items",
    as: "item",
    cond: { $gt: ["$$item.price", 10] }
  }
}

Meaning:
$items → array from DB
$$item → each element
$$item.price → field inside element
🔥 One-line understanding

👉 $ = database field
👉 $$ = temporary variable inside aggregation pipeline

🧠 Simple analogy

Think like programming:

const items = db.items;

items.map(item => item.price)

MongoDB	JavaScript
$items	items
$$item	item
⚡ Why MongoDB uses $$?

Because:

👉 $ is already reserved for operators like:

$group
$match
$sum

So MongoDB uses:

👉 $$ for internal variables

🚀 Final memory trick

$ = data from database
$$ = variable created inside pipeline

🔥 If you want next level