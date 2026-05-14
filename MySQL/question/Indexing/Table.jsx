| Use Case       | Index Type |
| -------------- | ---------- |
| Normal queries | B-TREE     |
| Unique fields  | UNIQUE     |
| Multi filters  | COMPOSITE  |
| JSON / Array   | GIN        |
| Search         | FULL-TEXT  |
| Conditional    | PARTIAL    |


⚠️ Important Rules

👉 Too many indexes = slow writes ❌
👉 Use indexes only where needed

🧠 MongoDB vs PostgreSQL


| MongoDB        | PostgreSQL      |
| -------------- | --------------- |
| createIndex()  | CREATE INDEX    |
| compound index | composite index |
| text index     | full-text index |



