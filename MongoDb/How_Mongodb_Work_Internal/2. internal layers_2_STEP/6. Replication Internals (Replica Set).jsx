🧠 6. Replication Internals (Replica Set)

MongoDB uses Primary-Secondary model

Architecture:
Client → Primary
            ↓
        Oplog (operation log)
            ↓
   Secondary nodes replicate

🧠 Oplog (VERY IMPORTANT)

👉 This is MongoDB’s heart of replication

It is:

A capped collection
Stores all write operations

Example:

{ op: "insert", ns: "db.users", doc: {...} }

⚡ Flow:
Write happens on Primary
Entry added to oplog
Secondaries read oplog
Apply changes
🧠 Consistency model:

| Mode           | Behavior |
| -------------- | -------- |
| Primary read   | strong   |
| Secondary read | eventual |
