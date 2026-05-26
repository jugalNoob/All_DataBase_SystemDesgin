
| Type                  | Meaning        |
| --------------------- | -------------- |
| **One-to-One (1:1)**  | One → Only ONE |
| **One-to-Many (1:N)** | One → MANY     |


✅ One-to-Many (1:N)

👉 One user has many orders

User:
{
  name: "Jugal"
}

Orders:
[
  { userId: 1, product: "Phone" },
  { userId: 1, product: "Laptop" }
]


👉 Relationship:

User (1) ─────< Orders (Many)


✔️ One user → multiple orders

🔥 Key Difference (Very Important)

| Feature   | One-to-One     | One-to-Many      |
| --------- | -------------- | ---------------- |
| Count     | 1 ↔ 1          | 1 ↔ many         |
| Example   | User → Profile | User → Orders    |
| Data Size | Small          | Can grow large   |
| Design    | Embed mostly   | Reference mostly |


🧠 Easy Trick to Remember

👉 Ask yourself:

“Can this user have only one?” → ✅ 1:1
“Can this user have multiple?” → ✅ 1:N
⚡ Real-Life Analogy
🪪 Person → Aadhaar → 1:1
🛒 Person → Orders → 1:N
🚀 Final Answer (Interview)

No, one-to-one and one-to-many are not the same. One-to-one means a single document is linked to exactly one other document, while one-to-many means a single document can be linked to multiple documents. The difference depends on how many related records exist.