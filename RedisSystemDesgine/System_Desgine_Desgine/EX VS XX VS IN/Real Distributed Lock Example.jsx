Real Distributed Lock Example

Real Distributed Lock Example
SET lock:order:101 "locked" NX EX 30

Meaning:

NX
→ Create lock only if absent

EX 30
→ Auto delete after 30 sec

If another server tries:

SET lock:order:101 "locked" NX EX 30

Result:

Fail

Lock already exists


| Option | Meaning                       | When Success |
| ------ | ----------------------------- | ------------ |
| EX     | Set TTL                       | Always       |
| XX     | Set only if key exists        | Existing key |
| NX     | Set only if key doesn't exist | New key      |



Easy Memory Trick
EX = Expire

XX = eXists eXists

NX = Not eXists
Example
SET user:1 "Jugal" EX 60
Store key

Delete after 60 sec
SET user:1 "Sharma" XX
Update only if key exists
SET user:1 "Jugal" NX
Create only if key doesn't exist

These three options are commonly used together in Redis caching, session management, idempotency, and distributed locking systems.