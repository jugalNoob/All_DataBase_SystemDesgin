8. Distributed Locking

Now imagine:

Server 1
Server 2
Server 3

All running the same application.

Simple mutex no longer works.

Each server has its own memory.

Problem

Cron Job runs on all servers.

Server 1 → Send Email
Server 2 → Send Email
Server 3 → Send Email

Customer gets 3 emails.

Solution

Distributed Lock

Store lock in:

Redis
etcd
ZooKeeper
Flow
Server 1 gets lock

Server 2 waits

Server 3 waits
Use Cases
Cron jobs
Leader election
Distributed schedulers