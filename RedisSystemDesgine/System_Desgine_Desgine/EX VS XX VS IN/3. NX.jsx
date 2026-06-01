3. NX

You wrote "IN", but usually interviewers mean NX.

NX = Only Set If Key Does NOT Exist

SET lock:payment "locked" NX

Meaning:

If key does not exist
     ↓
Create

If key exists
     ↓
Do nothing
Example

Redis:

(No key)

Run:

SET user:1 "Jugal" NX

Result:

Created

Now run again:

SET user:1 "Sharma" NX

Result:

Ignored

Because key already exists.

Use Cases

✅ Distributed Lock

✅ Idempotency Key

✅ Unique Operations