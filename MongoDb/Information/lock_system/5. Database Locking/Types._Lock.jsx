Types of Database Lock
1. Row-Level Lock (Most Important)

Locks only one row.

Example:

User Wallet Row

While A is updating:

A → locked row
B → waits

Other rows are free.

2. Table-Level Lock

Locks entire table.

Example:

Users Table

While A updates:

Everyone else waits

Slower, used rarely.

3. Shared Lock (Read Lock)

Multiple users can read.

User A → Read ✓
User B → Read ✓
User C → Read ✓

No one modifies data.

4. Exclusive Lock (Write Lock)

Only one writer allowed.

User A → Write ✓
Others → Wait
Simple Real Example
Bank System
Balance = 1000

User A:

Lock row
Read 1000
Update 500
Unlock

User B:

Wait
Lock row
Read 500
Update 0
Unlock