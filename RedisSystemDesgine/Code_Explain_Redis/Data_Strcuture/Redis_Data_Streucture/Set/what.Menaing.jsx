| Feature       | Meaning                                        |
| ------------- | ---------------------------------------------- |
| No duplicates | ❌ Same value cannot be stored twice            |
| Unordered     | ✔ No indexing like array                       |
| Use case      | Store **unique items (like users, tags, IDs)** |



🔥 Example
SADD users "jugal"
SADD users "rahul"
SADD users "jugal"


👉 Redis stores:

users = { "jugal", "rahul" }

⚠️ Second "jugal" is ignored because
 SET only keeps unique values.
