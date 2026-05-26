4️⃣ Deadlock
Meaning

Two transactions wait for each other forever.

Example
Transaction A locks User Table
Transaction B locks Order Table

A wants Order Table
B wants User Table

Both waiting forever ❌
Deadlock Diagram
Transaction A
   LOCK User

Transaction B
   LOCK Order

A waits for Order
B waits for User

DEADLOCK ❌
Real Example

Bank transfer:

A transfers to B
B transfers to A

Both lock accounts differently.

Deadlock can happen.

Deadlock Solutions

| Solution             | Meaning                  |
| -------------------- | ------------------------ |
| Lock ordering        | Always lock same order   |
| Timeout              | Kill long waiting query  |
| Retry logic          | Retry failed transaction |
| Smaller transactions | Reduce lock time         |



Best Practice

Always lock tables in same order.

Example:

Always:
User → Order → Payment

Never random order.