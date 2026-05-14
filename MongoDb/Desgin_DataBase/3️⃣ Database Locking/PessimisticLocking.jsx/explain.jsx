3️⃣ Pessimistic Locking
Idea
"Conflicts WILL happen"

System locks row immediately.

Nobody else can modify until lock released.

Step-by-Step

Suppose:

Seat A1 available

User A starts booking.

DB locks seat.

Flow
User A → LOCK seat A1
User B → WAIT

A payment success
A booking complete
LOCK released

Now B continues
SQL Example
SELECT * FROM seats
WHERE seat_id = 1
FOR UPDATE;

This locks row.

Pessimistic Locking Diagram
User A → LOCK row
          ↓
       Update
          ↓
       Commit
          ↓
      Unlock row

User B waits...
Where Use?


| System         | Why                  |
| -------------- | -------------------- |
| Banking        | Money critical       |
| Ticket Booking | Avoid double booking |
| Inventory      | Prevent overselling  |
| Payment        | Strong consistency   |


Advantages

| Benefit            | Meaning            |
| ------------------ | ------------------ |
| Safe               | Prevents conflicts |
| Strong consistency | Critical systems   |




Disadvantages

| Problem   | Meaning         |
| --------- | --------------- |
| Slow      | Waiting happens |
| Blocking  | Users can queue |
| Deadlocks | Possible        |



