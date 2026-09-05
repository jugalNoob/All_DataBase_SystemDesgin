| Symbol   | Meaning                |
| -------- | ---------------------- |
| `^`      | Start of string        |
| `$`      | End of string          |
| `.`      | Any single character   |
| `*`      | 0 or more              |
| `+`      | 1 or more              |
| `?`      | Optional               |
| `{5}`    | Exactly 5 times        |
| `{5,10}` | Between 5 and 10 times |
| `i`      | Case-insensitive       |


| Pattern      | Meaning                            |
| ------------ | ---------------------------------- |
| `/^A/`       | Starts with `A`                    |
| `/A$/`       | Ends with `A`                      |
| `/^A.*Z$/`   | Starts with `A`, ends with `Z`     |
| `/^.{5}$/`   | Exactly 5 characters               |
| `/^.{3,8}$/` | Length between 3 and 8             |
| `/^.{5,}$/`  | Length at least 5                  |
| `/^.{0,5}$/` | Length at most 5                   |
| `/john/i`    | Contains "john" (case-insensitive) |
