2. What happens in Redis?

Initially there is nothing:

Redis

(empty)
First request

Postman:

Idempotency-Key: abc-123

Your Node.js code creates:

Idempotency:abc-123

Then:

SET Idempotency:abc-123 PROCESSING EX 30 NX

Redis:

Idempotency:abc-123
        │
        ▼
   PROCESSING

Redis returns:

OK

Therefore:

if (!result)

is false.

The request continues.

3. First request starts processing

Your code:

await sleep(10000);

This is just for testing.

So for 10 seconds:

Redis
   │
   └── Idempotency:abc-123
            │
            └── PROCESSING

If you send another request during these 10 seconds:

Same Idempotency-Key
        │
        ▼
Redis SET NX
        │
        ▼
       NULL

Because the key already exists.

4. Second request

The second request enters:

if (!result) {

Then:

const value = await redisClient.get(key);

Redis returns:

PROCESSING

Then:

if (value === "PROCESSING") {

So response:

409 Conflict
{
  "message": "Request is already being processed"
}

Most importantly:

The second request does NOT create another user.

5. First request finishes

After 10 seconds:

const user = {
  name,
  email
};

Then:

const response = {
  message: "User created successfully",
  user
};

Now we replace:

PROCESSING

with:

{
  "status": "complete",
  "httpStatus": 201,
  "response": {
    "message": "User created successfully",
    "user": {
      "name": "anku",
      "email": "anku@gmail.com"
    }
  }
}

Redis now looks like:

Idempotency:abc-123
        │
        ▼
      COMPLETE
        │
        ├── httpStatus: 201
        │
        └── response
             │
             ├── message
             └── user

Then first request gets:

201 Created
6. Third request with SAME key

Now send:

Idempotency-Key: abc-123

again.

Redis:

SET Idempotency:abc-123 PROCESSING EX 30 NX

returns:

NULL

because the key already exists.

Then:

const value = await redisClient.get(key);

returns the completed JSON.

Your code:

const data = JSON.parse(value);

Then:

return res
  .status(data.httpStatus)
  .json(data.response);

The API returns:

201 Created
{
  "message": "User created successfully",
  "user": {
    "name": "anku",
    "email": "anku@gmail.com"
  }
}

It does not create another user.

7. Postman testing

Use this body:

{
  "name": "anku",
  "email": "anku@gmail.com"
}

Headers:

Content-Type: application/json
Idempotency-Key: abc-123
Test 1

Send request.

Expected:

201 Created

Server:

FIRST REQUEST
PROCESSING USER...
USER CREATED
RESPONSE STORED IN REDIS
Test 2

While Test 1 is waiting during the 10-second sleep(), send the same request again.

Same:

Idempotency-Key: abc-123

Expected:

409 Conflict

Server:

KEY ALREADY EXISTS
REDIS VALUE: PROCESSING
Test 3

After Test 1 completes, send the same request again.

Same:

Idempotency-Key: abc-123

Expected:

201 Created

Server:

KEY ALREADY EXISTS
REDIS VALUE: {"status":"complete", ...}

It returns the old response.

8. Very important: same key vs new key
Same operation
Request 1 → abc-123
Request 2 → abc-123
Request 3 → abc-123

These are considered the same operation.

New operation
Request 4 → xyz-456

This is a new operation.

So:

abc-123
   ↓
Create user once
   ↓
Retries return same result


xyz-456
   ↓
New operation
   ↓
Create another user

That's the core idea of idempotency.

One thing to improve after this test

For learning, the above Redis flow is good. For a real user/payment API, don't rely on Redis alone to guarantee that the database operation happens only once. The next step would be:

Postman
   ↓
Idempotency-Key
   ↓
Redis
   ↓
Database Idempotency Record
   ↓
Database Transaction
   ↓
User/Payment
   ↓
Store Response

That is the more production-oriented design.