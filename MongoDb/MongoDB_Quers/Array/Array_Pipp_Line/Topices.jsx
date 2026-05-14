Array Expression Operators
MongoDB $isArray Operator
MongoDB $size Operator
MongoDB $arrayElemAt Operator
MongoDB $concatArrays Operator
MongoDB $reverseArray Operator

    
📌 MongoDB Array Expression Operators


| Operator        | Description                                                  | Example                                                                      |
| --------------- | ------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| `$isArray`      | Checks if a value is an **array**; returns `true` or `false` | `{ $isArray: "$tags" }` → true if `tags` is an array                         |
| `$size`         | Returns the **number of elements** in an array               | `{ $size: "$tags" }` → returns array length                                  |
| `$arrayElemAt`  | Returns the element at a **specified index** in an array     | `{ $arrayElemAt: [ "$tags", 2 ] }` → returns 3rd element (index starts at 0) |
| `$concatArrays` | **Concatenates multiple arrays** into one                    | `{ $concatArrays: [ "$tags", "$categories" ] }`                              |
| `$reverseArray` | Returns the array in **reverse order**                       | `{ $reverseArray: "$tags" }` → reverses the array                            |

