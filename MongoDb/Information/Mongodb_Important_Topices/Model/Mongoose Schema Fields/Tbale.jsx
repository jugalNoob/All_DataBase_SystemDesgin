MongoDB / Mongoose Schema Fields Explained

In MongoDB, the schema is optional (it’s schemaless), but with Mongoose,
 we can enforce a schema for documents in a collection.


 1️⃣ type — Field Data Type

Specifies the type of data stored in a field. Common types:


| Type         | Description                   | Example                                                         |
| ------------ | ----------------------------- | --------------------------------------------------------------- |
| `String`     | Text                          | `name: { type: String }`                                        |
| `Number`     | Numeric                       | `age: { type: Number }`                                         |
| `Boolean`    | True/False                    | `isActive: { type: Boolean }`                                   |
| `Date`       | Date/time                     | `createdAt: { type: Date }`                                     |
| `Array`      | List of values                | `tags: { type: [String] }`                                      |
| `ObjectId`   | Reference to another document | `userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }` |
| `Buffer`     | Binary data                   | `photo: { type: Buffer }`                                       |
| `Mixed`      | Any type (dynamic)            | `extra: { type: mongoose.Schema.Types.Mixed }`                  |
| `Decimal128` | High precision decimal        | `price: { type: mongoose.Schema.Types.Decimal128 }`             |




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
