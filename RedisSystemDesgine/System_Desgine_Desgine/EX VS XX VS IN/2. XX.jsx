2. XX

XX = Only Update If Key Exists

SET user:1 "New Name" XX

Meaning:

If key exists
    ↓
Update

If key doesn't exist
    ↓
Do nothing
Example

Redis contains:

user:1 = Jugal

Run:

SET user:1 "Sharma" XX

Result:

user:1 = Sharma

But:

SET user:999 "ABC" XX

Result:

Key doesn't exist

Nothing happens
Use Cases

✅ Update cache only if present

✅ Distributed locks renewal

✅ Prevent accidental creation