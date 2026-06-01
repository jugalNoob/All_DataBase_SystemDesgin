6. Optimistic Locking (Easy Meaning)

Optimistic Locking means:

We assume conflicts are rare, so we do NOT lock data first.
Instead, we check at the end if someone else already changed it.

Real Life Example (Profile Update)

User profile:

name: John
version: 1

Two requests come:

Request A → change name to "John Kumar"
Request B → change name to "John Smith"
Step 1: Both Read Same Data
A reads: version = 1
B reads: version = 1

No lock is taken.

Step 2: A Updates First
A sends update with version = 1

Database checks:

Current version = 1 → OK

So update happens:

name = John Kumar
version = 2
Step 3: B Tries to Update
B sends update with version = 1

Database checks:

Current version = 2
Expected version = 1 ❌ mismatch

So update is rejected.

Final Result
name = John Kumar (correct latest)

B must retry.

Simple Idea
No lock
Check version before update
If version changed → reject update
Why called “Optimistic”?

Because it assumes:

Conflicts are rare → so no locking needed