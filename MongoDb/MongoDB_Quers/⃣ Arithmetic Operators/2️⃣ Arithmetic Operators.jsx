
2️⃣ Arithmetic Operators


| Operator    | Description                      | Example                                   |
| ----------- | -------------------------------- | ----------------------------------------- |
| `$add`      | Adds numbers or dates            | `{ $add: ["$price", 10] }`                |
| `$subtract` | Subtracts numbers or dates       | `{ $subtract: ["$price", 5] }`            |
| `$multiply` | Multiplies numbers               | `{ $multiply: ["$price", 2] }`            |
| `$divide`   | Divides numbers                  | `{ $divide: ["$price", 2] }`              |
| `$mod`      | Remainder of division            | `{ $mod: ["$price", 3] }`                 |
| `$abs`      | Absolute value                   | `{ $abs: { $subtract: ["$price", 50] } }` |
| `$ceil`     | Round up                         | `{ $ceil: "$price" }`                     |
| `$floor`    | Round down                       | `{ $floor: "$price" }`                    |
| `$round`    | Round to nearest integer/decimal | `{ $round: ["$price", 2] }`               |


