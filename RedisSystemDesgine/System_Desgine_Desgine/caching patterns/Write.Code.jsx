Let's take a real Node.js + Redis + MongoDB example.

Scenario: User Activity Logs

Whenever a user performs an action:

Login
Logout
View Product
Add To Cart
Search

Millions of records are generated.

Most of these records are never read immediately.

Write Around Flow
Write

Don't cache.

User Action
     │
     ▼
MongoDB
Read Later
Admin Opens Report
      │
      ▼
Redis MISS
      │
      ▼
MongoDB
      │
      ▼
Redis SET
      │
      ▼
Return Data
Code Example
POST Activity

Write directly to MongoDB.

app.post("/activity", async (req, res) => {

    await Activity.create({
        userId: req.body.userId,
        action: req.body.action,
        time: new Date()
    });

    res.send("saved");
});

Notice:

redis.set(...)

is NOT called.

This is Write Around.

GET Activity Report

Now an admin wants activity data.

app.get("/activity/:userId", async (req, res) => {

    const key = `activity:${req.params.userId}`;

    let data = await redis.get(key);

    if (data) {
        return res.json(JSON.parse(data));
    }

    data = await Activity.find({
        userId: req.params.userId
    });

    await redis.set(
        key,
        JSON.stringify(data),
        "EX",
        300
    );

    res.json(data);

});
What Happens?
User Generates Activity
1000000 Writes
      │
      ▼
MongoDB

Redis remains clean.

Admin Opens Report
Redis MISS
    │
    ▼
MongoDB
    │
    ▼
Redis SET

Now Redis stores only useful data.

E-commerce Example

Suppose users search products:

Laptop
Mobile
TV
Shoes

You store every search event.

Write
await SearchLog.create({
   query: "laptop"
});

Direct DB write.

No Redis.

Analytics Dashboard
Top Searches
Last 30 Days

When manager opens dashboard:

Redis MISS
     │
     ▼
MongoDB Aggregation
     │
     ▼
Redis SET

Now cache the report because it may be requested repeatedly.

When Companies Use Write Around
Audit Logs
Password Changed
Address Updated
Email Changed
User Tracking
Page Views
Button Clicks
Search History
Analytics
Product Views
Ad Clicks
Website Visits
IoT Data
Temperature
GPS
Sensor Events

Millions of writes, very few reads.

Interview Answer

How do you implement Write Around?

Write data directly to the database.
Do not update Redis during writes.
On the first read, check Redis.
If cache miss, fetch from DB.
Store the result in Redis.
Future reads use Redis.
Write
  ↓
Database

Read
  ↓
Redis MISS
  ↓
Database
  ↓
Redis SET
  ↓
Redis HIT

A good rule:

User Profile      → Cache Aside
Product Catalog   → Cache Aside / Write Through
Likes Counter     → Write Behind
Audit Logs        → Write Around
Analytics Events  → Write Around