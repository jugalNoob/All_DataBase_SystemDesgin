Here’s a clean, step-by-step way to create a MongoDB Replica Set locally (FAANG-style foundation concept).
We’ll create 3 MongoDB nodes on your single machine:


mongo1 → Primary candidate


mongo2 → Secondary


mongo3 → Secondary



🧠 0. What you are building
        Replica Set: rs0

   mongo1 (27017)  → PRIMARY
   mongo2 (27018)  → SECONDARY
   mongo3 (27019)  → SECONDARY


📁 1. Create data directories
Open terminal (Windows PowerShell or CMD):
mkdir -p C:\mongo-replica\mongo1
mkdir -p C:\mongo-replica\mongo2
mkdir -p C:\mongo-replica\mongo3


🚀 2. Start 3 MongoDB instances
Open 3 separate terminals

🟢 Terminal 1 (mongo1)
mongod --replSet rs0 --port 27017 --dbpath C:\mongo-replica\mongo1


🟡 Terminal 2 (mongo2)
mongod --replSet rs0 --port 27018 --dbpath C:\mongo-replica\mongo2


🔵 Terminal 3 (mongo3)
mongod --replSet rs0 --port 27019 --dbpath C:\mongo-replica\mongo3


⚙️ 3. Initialize Replica Set
Now open Mongo shell on primary node
mongosh --port 27017


Run this config:
rs.initiate({
  _id: "rs0",
  members: [
    { _id: 0, host: "localhost:27017" },
    { _id: 1, host: "localhost:27018" },
    { _id: 2, host: "localhost:27019" }
  ]
});


🔍 4. Check status
rs.status()

You will see:


One node = PRIMARY


Two nodes = SECONDARY



🧪 5. Test replication
Insert data (on primary)
use testDB;

db.users.insertOne({ name: "Jugal", role: "dev" });


Switch to secondary (read test)
mongosh --port 27018

Now run:
rs.slaveOk()
db.users.find()

✔ You will see the same data (replicated)

⚡ 6. Test failover (VERY IMPORTANT)
Stop PRIMARY (Ctrl + C on mongo1)
👉 MongoDB will automatically:


Promote mongo2 or mongo3 as new PRIMARY


Check again:
rs.status()


🧠 7. What you just built (important concept)
You now have:
✔ High Availability
If one server dies → system still works
✔ Data Replication
Same data copied across nodes
✔ Automatic Failover
New primary elected automatically

🔥 8. How Node.js connects to this
mongoose.connect(
  "mongodb://localhost:27017,localhost:27018,localhost:27019/testDB?replicaSet=rs0"
);


⚡ 9. Real production mapping
Local setupProduction27017Node 1 (AWS EC2)27018Node 2 (AWS EC2)27019Node 3 (AWS EC2)

🧠 One-line memory
👉 Replica Set = multiple MongoDB servers + one primary + automatic backup + failover

🚀 If you want next level
I can also show you:
🔥 How MongoDB elects PRIMARY (Raft-style voting)
🔥 How reads/writes routing works internally
🔥 Replica Set + Sharding combined architecture
🔥 Real Instagram-style DB design