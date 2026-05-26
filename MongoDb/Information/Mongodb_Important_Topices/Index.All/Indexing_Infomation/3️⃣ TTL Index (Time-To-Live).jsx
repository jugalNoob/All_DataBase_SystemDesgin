3️⃣ TTL Index (Time-To-Live)

Purpose: Automatically delete documents after a certain time

Syntax:

db.manapis.createIndex({ createdAt: 1 }, { expireAfterSeconds: 3600 })


Example:

{ name: "TempData", createdAt: ISODate("2026-02-27T00:00:00Z") }
// Will auto-delete 1 hour after createdAt


Use case: Sessions, cache data, temporary logs

✅ Keeps collection clean automatically


Q why not use expireAfterSconds::::::::::

❌ 2. TTL Index (WRONG USAGE)
userSchema.index(
  { country: 1, price: 1, _id: 1 },
  { expireAfterSeconds: 604800 }
);


⚠️ Problem:

TTL works ONLY on Date field

You used country, price → ❌ invalid for expiration

✅ Correct way:

userSchema.index(
  { createdAt: 1 },
  { expireAfterSeconds: 604800 } // 7 days
);


👉 Rule:

TTL index must be on a single Date field