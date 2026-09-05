| Index Type   | Command                                                       |
| ------------ | ------------------------------------------------------------- |
| Single field | `createIndex({ age: 1 })`                                     |
| Compound     | `createIndex({ age: 1, name: 1 })`                            |
| Unique       | `createIndex({ email: 1 }, { unique: true })`                 |
| Sparse       | `createIndex({ email: 1 }, { sparse: true })`                 |
| Text         | `createIndex({ description: "text" })`                        |
| TTL          | `createIndex({ createdAt: 1 }, { expireAfterSeconds: 3600 })` |
| Show indexes | `db.manapis.getIndexes()`                                     |
