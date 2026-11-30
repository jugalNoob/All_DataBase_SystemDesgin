2. Start Docker

Run:

docker compose up -d

Check:

docker ps

You should see:

redis-master-1
redis-master-2
redis-master-3
redis-replica-1
redis-replica-2
redis-replica-3
3. Create the Redis Cluster

Now run:

docker exec -it redis-master-1 redis-cli \
  --cluster create \
  redis-master-1:6379 \
  redis-master-2:6379 \
  redis-master-3:6379 \
  redis-replica-1:6379 \
  redis-replica-2:6379 \
  redis-replica-3:6379 \
  --cluster-replicas 1

Redis will ask:

Can I set the above configuration? (type 'yes' to accept):

Enter:

yes

Now Redis will create:

3 Masters
+
3 Replicas
4. What just happened?

Redis automatically creates the 16,384 hash slots.

Something conceptually like:

             Redis Cluster
                  |
       ┌──────────┼──────────┐
       ↓          ↓          ↓
    Master 1   Master 2   Master 3
    slots      slots      slots
    0-5460     5461-10922 10923-16383
       |          |          |
       ↓          ↓          ↓
   Replica 1  Replica 2  Replica 3

So:

Sharding
Master 1 → part of data
Master 2 → another part
Master 3 → another part
Replication
Master 1 → Replica 1
Master 2 → Replica 2
Master 3 → Replica 3
Cluster
Master + Replica + Slots + Failover
5. Check the cluster

Run:

docker exec -it redis-master-1 redis-cli -p 6379 cluster nodes

You should get something similar to:

abc123 redis-master-1:6379@16379 master - 0  ... 0-5460
def456 redis-master-2:6379@16379 master - 0  ... 5461-10922
ghi789 redis-master-3:6379@16379 master - 0  ... 10923-16383

xxx111 redis-replica-1:6379@16379 slave abc123
xxx222 redis-replica-2:6379@16379 slave def456
xxx333 redis-replica-3:6379@16379 slave ghi789

The important part:

MASTER
MASTER
MASTER

SLAVE
SLAVE
SLAVE