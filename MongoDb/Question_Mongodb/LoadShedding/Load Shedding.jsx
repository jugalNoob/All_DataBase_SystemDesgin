Load Shedding


Perfect 🔥
Now you’re thinking like production engineer.

You’re using:

Simple MongoDB .find() GET API

Pool size = limited

Circuit breaker

Bulkhead

Now let’s add two very powerful production concepts:




🔥 1️⃣ What Is Load Shedding? (Simple Meaning)

Load shedding =
👉 Drop some traffic intentionally to save the system

.. Instead of:

1000 requests hit API
DB capacity = 200
System crashes ❌


... We do:

If overload detected →
Reject extra 800 requests fast (HTTP 503)
System survives ✅


.. It protects:

MongoDB

Event loop

CPU

Connection pool

Entire API




🧠 Real Example

Companies like:

Netflix

Amazon

Drop traffic during overload to protect core services.

That’s load shedding.





🔥 Why You Need It (20k–50k REST API)

If traffic spike happens:

Mongo pool full

Requests waiting

Response time increases

Node event loop blocked

Everything slow

Load shedding prevents queue buildup.






🔥 Simple Implementation in Your GET API
Step 1: Track Active Requests
let activeRequests = 0;
const MAX_CONCURRENT = 100; // safe limit for your DB

Step 2: Middleware
const loadShedding = (req, res, next) => {
  if (activeRequests >= MAX_CONCURRENT) {
    return res.status(503).json({
      message: "Server busy. Try again later."
    });
  }

  activeRequests++;
  res.on("finish", () => {
    activeRequests--;
  });

  next();
};

Step 3: Apply to GET route
app.get("/users", loadShedding, async (req, res) => {
  ...
});


Now:

If too many concurrent DB calls →
Extra requests rejected immediately.

🔥 System survives.



🧠 When Load Shedding Should Trigger?

Mongo response time > threshold

Connection pool > 80% used

CPU > 80%

Event loop lag > 100ms

You can make it dynamic later.


