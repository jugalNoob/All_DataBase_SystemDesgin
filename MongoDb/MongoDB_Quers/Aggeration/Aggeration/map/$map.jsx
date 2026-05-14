MongoDB $map

Purpose: Transform each element of an array into something else.

Think of it as “for each element, do something and return a new array”.

Syntax
{
  $map: {
    input: <array>,       // the array you want to iterate
    as: <variableName>,   // name for each element in the iteration
    in: <expression>      // what to return for each element
  }
}


input → the original array

as → the variable name for each element (default: this)

in → the expression you want applied to each element

Examples
1️⃣ Uppercase each hobby
db.manapis.aggregate([
  {
    $project: {
      hobbiesUpper: {
        $map: {
          input: "$hobbies",
          as: "h",
          in: { $toUpper: "$$h" }
        }
      }
    }
  }
])


Input:

"hobbies": ["copy", "firewall"]


Output:

"hobbiesUpper": ["COPY", "FIREWALL"]

2️⃣ Add prefix to each hobby
db.manapis.aggregate([
  {
    $project: {
      hobbiesPrefixed: {
        $map: {
          input: "$hobbies",
          as: "h",
          in: { $concat: ["Hobby: ", "$$h"] }
        }
      }
    }
  }
])


Output:

"hobbiesPrefixed": ["Hobby: copy", "Hobby: firewall"]

3️⃣ Multiply numbers in an array by 10
db.numbers.aggregate([
  {
    $project: {
      scaledNumbers: {
        $map: {
          input: "$numbers",
          as: "n",
          in: { $multiply: ["$$n", 10] }
        }
      }
    }
  }
])


Input:

"numbers": [1,2,3]


Output:

"scaledNumbers": [10,20,30]

Key Points

$map always returns a new array.

Use $$variableName to refer to the current element.

You can combine $map with $toUpper, $concat, $multiply, $toString, etc.

💡 Real-world FAANG Example:

Suppose hobbies array, you want uppercase + join into a string:

db.manapis.aggregate([
  {
    $project: {
      hobbiesStringUpper: {
        $reduce: {
          input: { $map: { input: "$hobbies", as: "h", in: { $toUpper: "$$h" } } },
          initialValue: "",
          in: { $concat: ["$$value", { $cond: [{ $eq: ["$$value",""] }, "", ","] }, "$$this"] }
        }
      }
    }
  }
])


Output:

"hobbiesStringUpper": "COPY,FIREWALL"
