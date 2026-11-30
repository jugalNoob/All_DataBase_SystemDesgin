
2. Validation
3. Replication

as a simple sequence. Each solves a different problem.


1. Validation comes first

For login:

{
  email: "jugal@gmail.com",
  password: "123456"
}

Validate the request before doing expensive work.

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

Why?

Bad request
   ↓
reject immediately
   ↓
MongoDB never touched

This protects your database from garbage requests.

2. Rate limiting should be very early

For login, this is more important than Bloom Filter.

Example:

IP: 1.2.3.4
       ↓
Redis
       ↓
100 attempts/minute?
       ↓
YES → 429
NO  → continue

You can also rate-limit by:

IP
+
email
+
IP + email

This protects against brute-force attacks.

3. Bloom Filter

Bloom Filter is useful when you have a very large user database.

Example:

Login email
     ↓
Bloom Filter
     ↓
Does email probably exist?
   /           \
 NO            YES
 ↓              ↓
reject       MongoDB

Important:

Bloom Filter has false positives.

It can say:

"Maybe user exists"

but it should not say:

"user definitely exists"

So:

Bloom = optimization
MongoDB = source of truth

Don't use Bloom Filter for authentication/security decisions by itself.

4. MongoDB index is extremely important

Your login query should have an index:

email: {
  type: String,
  unique: true,
  index: true
}

Then:

const user = await User.findOne({
  email
});

Without an index:

MongoDB
 ↓
scan many documents
 ↓
slow

With an index:

email
 ↓
B-Tree index
 ↓
find user quickly

For login, a proper index is usually much more important than Bloom Filter.

5. Replication

Now we come to your question about replication and lag.

MongoDB:

                 Primary
                   │
          ┌────────┴────────┐
          ↓                 ↓
     Secondary 1       Secondary 2

Writes go to:

Primary

Reads can potentially go to:

Secondary

But login has a special problem.

6. Replication lag

Suppose user changes password:

t=0

Primary:
password = NEW

Secondary hasn't received it yet:

Secondary:
password = OLD

If your login reads from Secondary immediately:

User logs in
    ↓
Secondary
    ↓
OLD password
    ↓
authentication fails

This is the stale-read problem.

Therefore, don't blindly send authentication reads to secondaries.

Authentication should generally read from Primary

Especially for:

password change
account lock
email change
2FA changes
account status

You want the latest state.

7. Where replicas help

Replication is excellent for read-heavy workloads that can tolerate slightly stale data.

For example:

Primary
  ↓
write user profile

Secondary
  ↓
profile lookup

Secondary
  ↓
analytics

Secondary
  ↓
reporting

But authentication is consistency-sensitive.

8. Redis becomes very useful

After successful login:

MongoDB
   ↓
verify password
   ↓
create session
   ↓
Redis

Example:

session:<sessionId>

Store:

{
  userId,
  role,
  loginAt
}

Then every request doesn't need to query MongoDB.

Request
   ↓
JWT/session
   ↓
Redis
   ↓
user session

This significantly reduces MongoDB load.

9. Don't put passwords in Redis

Never do:

redis.set(
  "user:123",
  {
    email,
    password
  }
);

Instead, MongoDB stores the password hash.

MongoDB
email
passwordHash
role
status

Redis stores things like:

session
rate limit
temporary OTP
account lock
cache
10. OTP login

For OTP:

POST /send-otp
       ↓
Validation
       ↓
Rate Limit
       ↓
Redis
       ↓
OTP + TTL
       ↓
SMS/Email provider

Example:

otp:user:123
TTL = 300 seconds

Don't store OTP permanently in MongoDB if Redis is enough.

11. Kafka should not be in the critical login path

This is important for your architecture.

Don't do:

Login
 ↓
MongoDB
 ↓
Kafka
 ↓
wait
 ↓
response

That makes login slower.

Instead:

Login
 ↓
MongoDB
 ↓
authentication success
 ↓
response
 ↓
Kafka event

For example:

login_success
login_failed
user_locked
password_changed

Kafka can then handle:

Analytics
Audit logs
Notifications
Security monitoring
Fraud detection