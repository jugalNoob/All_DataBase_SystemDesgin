| Type              | Example                                                     |
| ----------------- | ----------------------------------------------------------- |
| `String`          | `"Jugal"`                                                   |
| `Number`          | `22`                                                        |
| `Boolean`         | `true`                                                      |
| `Date`            | `new Date()`                                                |
| `Array`           | `["Cricket", "Coding"]`                                     |
| `Object` (Nested) | `{ state: "J&K" }`                                          |
| `ObjectId`        | Reference to another document                               |
| `Buffer`          | Binary data (images/files)                                  |
| `Mixed`           | Any type of data                                            |
| `Decimal128`      | High-precision decimal numbers                              |
| `Map`             | Key-value pairs                                             |
| `UUID`            | Universally unique identifier (supported in newer versions) |



| Option                    | Type / Use        | Description                          | Example                                                         |
| ------------------------- | ----------------- | ------------------------------------ | --------------------------------------------------------------- |
| **type**                  | Data type         | Defines field type                   | `name: { type: String }`                                        |
| **required**              | Boolean / Array   | Field must exist                     | `email: { type: String, required: true }`                       |
| **default**               | Value / Function  | Value if none provided               | `isActive: { type: Boolean, default: true }`                    |
| **unique**                | Boolean           | Ensures value is unique (uses index) | `email: { type: String, unique: true }`                         |
| **enum**                  | Array             | Restrict to specific values          | `role: { type: String, enum: ['user','admin'] }`                |
| **min / max**             | Number            | Numeric constraints                  | `age: { type: Number, min: 18, max: 100 }`                      |
| **match**                 | Regex             | String must match pattern            | `email: { type: String, match: /.+\@.+\..+/ }`                  |
| **ref**                   | ObjectId          | Reference another collection         | `author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }` |
| **select**                | Boolean           | Include/exclude in query by default  | `password: { type: String, select: false }`                     |
| **immutable**             | Boolean           | Cannot change after creation         | `createdAt: { type: Date, default: Date.now, immutable: true }` |
| **sparse**                | Boolean           | Index only documents with the field  | `email: { type: String, unique: true, sparse: true }`           |
| **trim**                  | Boolean           | Remove whitespace                    | `name: { type: String, trim: true }`                            |
| **lowercase / uppercase** | Boolean           | Convert string automatically         | `email: { type: String, lowercase: true }`                      |
| **validate**              | Function / Object | Custom validator                     | `age: { type: Number, validate: v => v >= 18 }`                 |
| **get / set**             | Function          | Transform value on get/set           | `name: { type: String, set: v => v.trim() }`                    |
| **alias**                 | String            | Alternative field name               | `fname: { type: String, alias: 'firstName' }`                   |
| **expires**               | Number / String   | TTL index for automatic deletion     | `createdAt: { type: Date, default: Date.now, expires: '7d' }`   |
