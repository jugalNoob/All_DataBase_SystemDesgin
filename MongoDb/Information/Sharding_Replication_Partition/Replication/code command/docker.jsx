You’re basically asking:

“How do I run multiple MongoDB instances (27017, 27018, 27019) using Docker Compose and then form a replica set?”

That’s exactly how real teams test MongoDB locally 👍

Let’s do it step-by-step.

🧠 1. What you are building

Using Docker Compose:

mongo1 → 27017 → PRIMARY
mongo2 → 27018 → SECONDARY
mongo3 → 27019 → SECONDARY


All inside one machine using containers.

📁 2. Create project folder
mkdir mongo-replica
cd mongo-replica

🐳 3. Create docker-compose.yml

Create file:

version: "3.8"

services:
  mongo1:
    image: mongo
    container_name: mongo1
    ports:
      - "27017:27017"
    command: ["mongod", "--replSet", "rs0", "--bind_ip_all"]

  mongo2:
    image: mongo
    container_name: mongo2
    ports:
      - "27018:27017"
    command: ["mongod", "--replSet", "rs0", "--bind_ip_all"]

  mongo3:
    image: mongo
    container_name: mongo3
    ports:
      - "27019:27017"
    command: ["mongod", "--replSet", "rs0", "--bind_ip_all"]

🚀 4. Start containers
docker-compose up -d


Check:

docker ps


You should see 3 MongoDB containers running.

⚙️ 5. Initialize Replica Set

Now enter mongo1:

docker exec -it mongo1 mongosh

Run this inside shell:
rs.initiate({
  _id: "rs0",
  members: [
    { _id: 0, host: "mongo1:27017" },
    { _id: 1, host: "mongo2:27017" },
    { _id: 2, host: "mongo3:27017" }
  ]
});

🔍 6. Check status
rs.status()


You should see:

1 PRIMARY
2 SECONDARY
🧪 7. Test replication

Inside mongo1:

use testDB;

db.users.insertOne({ name: "Jugal", role: "backend" });


Now check mongo2:

docker exec -it mongo2 mongosh

rs.slaveOk()
use testDB
db.users.find()


✔ Data is replicated

⚡ 8. Important concept (VERY IMPORTANT)

Even though you exposed:

27017, 27018, 27019


Inside Docker:

MongoDB still runs on 27017 internally
Docker maps ports externally

👉 That’s why replication uses:

mongo1:27017
mongo2:27017
mongo3:27017

🧠 9. What you just learned

You now understand:

✔ Docker MongoDB cluster
✔ Replica set formation
✔ Internal vs external ports
✔ Distributed database behavior
🔥 10. Node.js connection (real-world use)
mongoose.connect(
  "mongodb://localhost:27017,localhost:27018,localhost:27019/testDB?replicaSet=rs0"
);

🚀 11. Real production mapping


| Docker | AWS Production |
| ------ | -------------- |
| mongo1 | EC2 instance 1 |
| mongo2 | EC2 instance 2 |
| mongo3 | EC2 instance 3 |



⚡ Final simple summary

👉 Docker Compose runs multiple MongoDB containers
👉 Replica Set connects them as one system
👉 Mongo handles sync + failover automatically

🚀 If you want next level

I can show you:

🔥 How PRIMARY election works (Raft voting inside MongoDB)
🔥 How writes are acknowledged (w:1, w:majority)
🔥 How sharding + replica set combine (FAANG architecture)
🔥 How Kafka + Mongo + Redis work together in real systems