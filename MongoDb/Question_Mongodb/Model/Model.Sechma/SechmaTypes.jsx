| Type         | Description                                 | Example                                                |
| ------------ | ------------------------------------------- | ------------------------------------------------------ |
| `String`     | Text                                        | `name: String`                                         |
| `Number`     | Numeric                                     | `age: Number`                                          |
| `Boolean`    | true / false                                | `isActive: Boolean`                                    |
| `Date`       | Date and time                               | `birthDate: Date`                                      |
| `Array`      | List of items (any type)                    | `hobbies: [String]`                                    |
| `Buffer`     | Binary data                                 | `avatar: Buffer`                                       |
| `ObjectId`   | Reference to another document (foreign key) | `author: { type: Schema.Types.ObjectId, ref: 'User' }` |
| `Mixed`      | Any type, flexible                          | `data: Schema.Types.Mixed`                             |
| `Decimal128` | High-precision decimals                     | `price: Schema.Types.Decimal128`                       |
| `Map`        | Key-value object                            | `settings: Map`                                        |
