2. Replica — same data copied

Architecture:

              Node.js
                 |
                 v
             Primary
            Redis:6379
                 |
          replication
                 |
                 v
             Replica
            Redis:6380

You configure Redis itself.

Primary
port 6379
Replica
port 6380
replicaof 127.0.0.1 6379

Now:

Node.js
   |
   v
Primary
   |
   +------> Replica

If you run:

SET user:101 "Jugal"

the replica receives the replicated data.

So:

Primary:
user:101 = Jugal

Replica:
user:101 = Jugal
Why?

If primary crashes:

Primary ❌
   |
   v
Replica

The replica can be promoted to primary depending on your HA setup.

Replica = copy of data.

