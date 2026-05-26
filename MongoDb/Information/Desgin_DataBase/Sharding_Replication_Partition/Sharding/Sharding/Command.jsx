Perfect 👍 — let’s do a real MongoDB 3-shard cluster setup (step-by-step commands). This is exactly what you can explain in interviews or try locally.

🧠 Architecture Overview

We will create:

3 Shards  → shard1, shard2, shard3
1 Router  → mongos
1 Config Server → metadata

⚙️ 1️⃣ Start Config Server
mkdir -p /data/configdb

mongod --configsvr \
--replSet configReplSet \
--port 27019 \
--dbpath /data/configdb \
--bind_ip localhost

Initialize Config Replica Set
mongosh --port 27019

rs.initiate({
  _id: "configReplSet",
  configsvr: true,
  members: [
    { _id: 0, host: "localhost:27019" }
  ]
})

⚙️ 2️⃣ Start Shard Nodes (3 shards)
🔹 Shard 1
mkdir -p /data/shard1

mongod --shardsvr \
--replSet shard1ReplSet \
--port 27018 \
--dbpath /data/shard1 \
--bind_ip localhost

mongosh --port 27018

rs.initiate({
  _id: "shard1ReplSet",
  members: [{ _id: 0, host: "localhost:27018" }]
})

🔹 Shard 2
mkdir -p /data/shard2

mongod --shardsvr \
--replSet shard2ReplSet \
--port 27020 \
--dbpath /data/shard2 \
--bind_ip localhost

mongosh --port 27020

rs.initiate({
  _id: "shard2ReplSet",
  members: [{ _id: 0, host: "localhost:27020" }]
})

🔹 Shard 3
mkdir -p /data/shard3

mongod --shardsvr \
--replSet shard3ReplSet \
--port 27021 \
--dbpath /data/shard3 \
--bind_ip localhost

mongosh --port 27021

rs.initiate({
  _id: "shard3ReplSet",
  members: [{ _id: 0, host: "localhost:27021" }]
})

⚙️ 3️⃣ Start Mongos (Router)
mongos --configdb configReplSet/localhost:27019 \
--port 27017 \
--bind_ip localhost

⚙️ 4️⃣ Add Shards to Cluster

Connect to mongos:

mongosh --port 27017

sh.addShard("shard1ReplSet/localhost:27018")
sh.addShard("shard2ReplSet/localhost:27020")
sh.addShard("shard3ReplSet/localhost:27021")

⚙️ 5️⃣ Enable Sharding on Database
sh.enableSharding("mydb")

⚙️ 6️⃣ Create Collection + Shard Key
🔥 Hash Sharding (Recommended)
sh.shardCollection("mydb.users", { user_id: "hashed" })

OR Range Sharding
sh.shardCollection("mydb.users", { user_id: 1 })

⚙️ 7️⃣ Insert Data
use mydb

db.users.insertMany([
  { user_id: 101, name: "A" },
  { user_id: 102, name: "B" },
  { user_id: 103, name: "C" }
])

⚙️ 8️⃣ Check Data Distribution
sh.status()

🎯 Final Flow
Node.js App
     ↓
  mongos (27017)
     ↓
---------------------
| shard1 | shard2 | shard3 |
---------------------

🧠 Interview One-Liner

👉
“We configure a MongoDB sharded cluster using config servers, multiple shard replica sets, and a mongos router. Then we enable sharding on a database and shard a collection using a shard key like user_id.”

🚀 Pro Tip (Important)

In real production:

Each shard = Replica Set (3 nodes)
Config server = 3 nodes
Use Docker / Kubernetes

If you want next level 🔥
I can give: