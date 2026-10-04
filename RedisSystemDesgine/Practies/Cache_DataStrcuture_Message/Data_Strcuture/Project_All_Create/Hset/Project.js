Redis Hash Mini Project: User Profile Cache

A Redis Hash is like a JavaScript object.

Instead of:

{
   id: 101,
   name: "Jugal",
   email: "jugal@gmail.com",
   age: 25
}

Redis stores:

user:101

name  => Jugal
email => jugal@gmail.com
age   => 25
Real-Life Use Case

Suppose your application has:

Node.js
   │
   ▼
MongoDB

Every profile request hits MongoDB:

GET /profile/101
GET /profile/101
GET /profile/101

This creates unnecessary database load.

Instead:

Node.js
   │
   ▼
Redis Hash (Cache)
   │
   ▼
MongoDB (Fallback)
Mini Project: User Profile Cache
MongoDB Data
{
   _id: 101,
   name: "Jugal",
   email: "jugal@gmail.com",
   city: "Jammu"
}
Save User in Redis Hash
await redis.hSet(
    "user:101",
    {
        name: "Jugal",
        email: "jugal@gmail.com",
        city: "Jammu"
    }
);

Redis:

user:101

name  => Jugal
email => jugal@gmail.com
city  => Jammu
Get User Profile
const user = await redis.hGetAll("user:101");

console.log(user);

Output:

{
   name: 'Jugal',
   email: 'jugal@gmail.com',
   city: 'Jammu'
}
Express API Example
Create User Cache
app.post("/user", async (req, res) => {

    await redis.hSet(
        `user:${req.body.id}`,
        {
            name: req.body.name,
            email: req.body.email,
            city: req.body.city
        }
    );

    res.send("User Cached");
});
Get User
app.get("/user/:id", async (req, res) => {

    const user = await redis.hGetAll(
        `user:${req.params.id}`
    );

    res.json(user);
});
Advanced Backend Flow
Client
   │
GET /profile/101
   │
   ▼
Node.js
   │
   ▼
Redis HGETALL
   │
   ├── Found
   │      │
   │      ▼
   │   Return Data
   │
   └── Not Found
          │
          ▼
       MongoDB
          │
          ▼
       Redis HSET
          │
          ▼
       Return Data
Why Hash Instead of String?



String
await redis.set(

   
   "user:101",
   JSON.stringify(user)
);

Update email:

// Read entire JSON
// Modify email
// Save entire JSON again
Hash
await redis.hSet(
   "user:101",
   "email",
   "new@gmail.com"
);

Only the email field changes.

Much faster and more memory efficient.

Useful Hash Commands
Add / Update
await redis.hSet("user:101", {
   name: "Jugal",
   city: "Jammu"
});
Get One Field
await redis.hGet(
   "user:101",
   "name"
);

Output:

Jugal
Get All Fields
await redis.hGetAll(
   "user:101"
);
Delete Field
await redis.hDel(
   "user:101",
   "city"
);
Check Field Exists
await redis.hExists(
   "user:101",
   "email"
);