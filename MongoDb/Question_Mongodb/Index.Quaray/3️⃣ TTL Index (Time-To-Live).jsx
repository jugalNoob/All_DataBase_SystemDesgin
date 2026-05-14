3️⃣ TTL Index (Time-To-Live)

Purpose: Automatically delete documents after a certain time

Syntax:

db.manapis.createIndex({ createdAt: 1 }, { expireAfterSeconds: 3600 })


Example:

{ name: "TempData", createdAt: ISODate("2026-02-27T00:00:00Z") }
// Will auto-delete 1 hour after createdAt


Use case: Sessions, cache data, temporary logs

✅ Keeps collection clean automatically