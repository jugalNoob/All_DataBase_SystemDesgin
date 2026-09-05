partial index11. What is partial index?

Index only some documents.

db.users.createIndex(
  { age: 1 },
  { partialFilterExpression: { age: { $gt: 18 } } }
)

👉 Saves space + faster indexing