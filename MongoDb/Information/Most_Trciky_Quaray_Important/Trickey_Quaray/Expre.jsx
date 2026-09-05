
db.manapis.find({
  $expr: {
    $gt: ["$price", "$age"]
  }
})


db.manapis.find({
  name: /^.{4}$/
})


| Regex       | Meaning                                                                               |
| ----------- | ------------------------------------------------------------------------------------- |
| `/.{4}/`    | Contains any sequence of 4 consecutive characters (effectively strings of length ≥ 4) |
| `/^.{4}$/`  | Exactly 4 characters                                                                  |
| `/^.{4,}$/` | At least 4 characters                                                                 |
| `/^J/`      | Starts with `J`                                                                       |
| `/a$/`      | Ends with `a`                                                                         |
| `/ju/i`     | Contains `ju` (case-insensitive)                                                      |





db.manapis.find({ $expr:{$eq:[{$strLenCP:'$name'} , 4]   } })



Compare two fields

Equal (==)
db.manapis.find({
  $expr: {
    $eq: ["$age", "$price"]
  }
})

Returns documents where:

age == price