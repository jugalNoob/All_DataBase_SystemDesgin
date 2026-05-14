2️⃣ Optimistic Locking


2️⃣ Optimistic Locking
Idea
"Conflicts are rare"

System allows multiple reads.

Before update:

check version
if version changed → reject update

Step-by-Step

Suppose:

Product stock = 5

version = 1

User A Reads

stock = 5

version = 1

User B Reads

stock = 5

version = 1

User A Updates

UPDATE products

SET stock = 4,

version = 2

WHERE version = 1

Success ✅

User B Updates
UPDATE products
SET stock = 4,
version = 2
WHERE version = 1

Fails ❌

Because version already changed.

Optimistic Locking Diagram
User A ── Read version 1
User B ── Read version 1

User A updates → version 2 ✅
User B update fails ❌