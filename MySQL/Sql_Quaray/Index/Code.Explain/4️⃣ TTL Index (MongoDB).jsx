4️⃣ TTL Index (MongoDB)

TTL = Time To Live

Automatically deletes old data.

Example
db.logs.createIndex(
   { createdAt: 1 },
   { expireAfterSeconds: 3600 }
)
Meaning

After:

1 hour

MongoDB auto deletes documents.

Real Usage

Used for:

OTP expiration
session cleanup
cache cleanup
temporary logs
Example
OTP System
OTP valid for 5 minutes

TTL auto removes expired OTPs.