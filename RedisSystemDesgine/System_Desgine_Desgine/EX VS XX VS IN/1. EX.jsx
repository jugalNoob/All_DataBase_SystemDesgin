These are Redis options used with the SET command.

1. EX

EX = Expire

Set a TTL (Time To Live) in seconds.

SET user:1 "Jugal" EX 60

Meaning:

Store user:1

Delete automatically after 60 seconds
Example
await redis.set(
  "otp:123",
  "456789",
  "EX",
  300
);

OTP expires after:

300 seconds = 5 minutes
Use Cases

✅ OTP

✅ Session

✅ Cache

✅ Temporary Data