Good — now you’re moving into real production setup territory. Let’s do Docker-based Redis replication setup end-to-end for Redis.
I’ll show you:
✔ Docker Compose setup
✔ Master + 2 replicas
✔ Correct configuration files
✔ How replication actually works inside containers
✔ How to test it

🧠 1. Final architecture (what we are building)
        redis-master (6379)
           /        \
 redis-replica1   redis-replica2
   (6380)            (6381)

All running in Docker containers.

🐳 2. Project structure
redis-replication/
│
├── docker-compose.yml
├── redis-master.conf
├── redis-replica.conf


⚙️ 3. Docker Compose (FULL SETUP)
version: "3.8"

services:

  redis-master:
    image: redis:7
    container_name: redis-master
    ports:
      - "6379:6379"
    volumes:
      - ./redis-master.conf:/usr/local/etc/redis/redis.conf
    command: redis-server /usr/local/etc/redis/redis.conf

  redis-replica-1:
    image: redis:7
    container_name: redis-replica-1
    ports:
      - "6380:6379"
    volumes:
      - ./redis-replica.conf:/usr/local/etc/redis/redis.conf
    command: redis-server /usr/local/etc/redis/redis.conf
    depends_on:
      - redis-master

  redis-replica-2:
    image: redis:7
    container_name: redis-replica-2
    ports:
      - "6381:6379"
    volumes:
      - ./redis-replica.conf:/usr/local/etc/redis/redis.conf
    command: redis-server /usr/local/etc/redis/redis.conf
    depends_on:
      - redis-master


🧠 4. Master configuration
# redis-master.conf

port 6379

bind 0.0.0.0

protected-mode no

appendonly yes


🔁 5. Replica configuration
# redis-replica.conf

port 6379

bind 0.0.0.0

protected-mode no

replicaof redis-master 6379

appendonly yes


⚠️ IMPORTANT POINT
Instead of:
127.0.0.1

We use Docker service name:
redis-master

Because inside Docker network, containers talk by name.

🚀 6. Start everything
docker-compose up -d

Check running:
docker ps


🧪 7. Test replication
Connect to master:
docker exec -it redis-master redis-cli

Run:
SET name Jugal


Check replica 1:
docker exec -it redis-replica-1 redis-cli
GET name

Output:
Jugal


Check replica 2:
docker exec -it redis-replica-2 redis-cli
GET name

Output:
Jugal


🔁 8. What is happening internally
When you run:
SET name Jugal

Inside Redis:
MASTER:
✔ updates memory
✔ writes AOF (if enabled)
✔ sends replication stream

REPLICAS:
✔ receive command stream
✔ apply same operation
✔ update memory

🧠 9. Docker networking explanation
Inside Docker:
redis-master → redis-replica-1
             → redis-replica-2

They communicate using internal network DNS:
redis-master:6379

NOT localhost.

⚙️ 10. Verify replication status
On master:
redis-cli INFO replication

You will see:
role:master
connected_slaves:2

On replica:
role:slave
master_host:redis-master


🔥 11. Real-world upgrade (production style)
In real systems:
✔ Sentinel for failover
✔ AOF + RDB persistence
✔ TLS encrypted replication
✔ Kubernetes deployment

🧠 12. Mental model (VERY IMPORTANT)
Docker = infrastructure
Redis = replication engine
replicaof = data streaming setup


🚀 13. Interview-ready explanation

Redis replication in Docker works by running one master container and multiple replica containers connected via Docker networking. Replicas use the replicaof configuration to connect to the master and continuously stream write commands to stay synchronized.


💡 If you want next level
I can upgrade this into:
🔥 Option A
👉 Add Redis Sentinel (auto failover system)
🔥 Option B
👉 Convert this into Kubernetes Redis cluster setup
🔥 Option C
👉 Build Node.js app that writes to Redis master + reads from replicas
🔥 Option D
👉 Explain how production companies run Redis at scale (Netflix, Uber style)