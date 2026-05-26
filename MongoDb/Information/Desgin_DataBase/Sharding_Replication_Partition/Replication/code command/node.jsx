Great — now you’re moving into real production-level MongoDB usage.

Let’s connect Node.js → MongoDB Replica Set (rs0) properly.

🧠 1. What you are connecting to

Your replica set:

mongo1 → 27017 (PRIMARY)
mongo2 → 27018 (SECONDARY)
mongo3 → 27019 (SECONDARY)


👉 Node.js does NOT connect to one server
👉 It connects to the whole replica set

⚙️ 2. Install MongoDB driver / Mongoose
If using Mongoose (recommended)
npm install mongoose


OR native driver:

npm install mongodb

🚀 3. Node.js connection (Mongoose)
✅ IMPORTANT: Replica Set connection string
const mongoose = require("mongoose");

const MONGO_URI =
  "mongodb://localhost:27017,localhost:27018,localhost:27019/mydb?replicaSet=rs0";

mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB Replica Set Connected ✅"))
  .catch(err => console.log("Connection Error ❌", err));

🧠 4. What is happening internally?

When Node.js connects:

Step 1:

It connects to any node

Step 2:

MongoDB tells:

“I am PRIMARY → connect to me for writes”

Step 3:

Driver automatically:

routes writes → PRIMARY
reads → PRIMARY or SECONDARY (based on config)
⚙️ 5. Add read preference (VERY IMPORTANT)
mongoose.connect(MONGO_URI, {
  readPreference: "secondaryPreferred"
});

Meaning:
Operation	Node uses
Write	PRIMARY only
Read	SECONDARY if available
🔥 6. Real example API
const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect(
  "mongodb://localhost:27017,localhost:27018,localhost:27019/mydb?replicaSet=rs0"
);

const UserSchema = new mongoose.Schema({
  name: String
});

const User = mongoose.model("User", UserSchema);

// WRITE (goes to PRIMARY)
app.post("/user", async (req, res) => {
  const user = await User.create(req.body);
  res.json(user);
});

// READ (may go to SECONDARY)
app.get("/user", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

app.listen(3000, () => console.log("Server running"));

⚡ 7. Failover test (VERY IMPORTANT)

Now test real replica set power:

Step:
Stop PRIMARY (mongo1)
Wait 5–10 seconds

👉 MongoDB will:

Elect mongo2 or mongo3 as new PRIMARY
Node.js automatically reconnects
🧠 8. What you just achieved

You now have:

✔ High Availability DB
✔ Automatic failover
✔ Zero downtime switching
✔ Distributed database connection

🔥 9. Interview-level insight

When interviewer asks:

“How does Node.js handle MongoDB replica set?”

You answer:

The MongoDB driver connects to multiple hosts, discovers the replica set topology, identifies the PRIMARY, routes writes there, and uses SECONDARY nodes for reads based on read preference. If PRIMARY fails, automatic election happens and driver reconnects.

🚀 10. Common mistakes (avoid this)

❌ Using only one host:

mongodb://localhost:27017


✔ Correct:

mongodb://host1,host2,host3/?replicaSet=rs0

⚡ Final summary

👉 Node.js connects to replica set cluster, not a single DB
👉 MongoDB driver handles routing automatically
👉 Failover is transparent to your app