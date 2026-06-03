TTL Index (Time To Live)

TTL means:

Automatically delete documents after a specified time.

Very useful for:

OTPs
Session tokens
Temporary logs
Verification codes
Cache data
Example

Collection:

{
  otp: "123456",
  createdAt: new Date()
}

Create TTL index:

db.otps.createIndex(
  { createdAt: 1 },
  {
    expireAfterSeconds: 300
  }
)

300 seconds = 5 minutes.

What Happens?

Insert:

{
  otp: "123456",
  createdAt: new Date()
}

After:

5 minutes

MongoDB automatically deletes it.

No cron job needed.

No manual cleanup needed.

Real Project Example
Login OTP
{
  phone: "9999999999",
  otp: "456789",
  createdAt: new Date()
}

TTL:

db.otps.createIndex(
  { createdAt: 1 },
  {
    expireAfterSeconds: 300
  }
)

After 5 minutes:

OTP document automatically removed
Session Storage
{
  userId: 1,
  token: "abcxyz",
  createdAt: new Date()
}

TTL:

expireAfterSeconds: 86400

86400 seconds = 24 hours.

Session expires automatically.

How MongoDB Deletes

MongoDB runs a background TTL monitor.

TTL Monitor
      |
Check expired docs
      |
Delete them

It checks periodically (not exactly at the expiration second).

So a document may disappear a little later than the exact expiry time.