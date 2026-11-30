3. Redis configuration
Create six configuration files inside redis/.

Each node needs a unique cluster configuration file.

redis-1.conf
port 6379

bind 0.0.0.0
protected-mode no

cluster-enabled yes
cluster-config-file nodes.conf
cluster-node-timeout 5000

appendonly yes
dir /data

cluster-announce-ip redis-1
cluster-announce-port 6379
cluster-announce-bus-port 16379


For the other five files, use the same configuration but change the announced hostname:
File	Announced hostname
redis-1.conf	redis-1
redis-2.conf	redis-2
redis-3.conf	redis-3
redis-4.conf	redis-4
redis-5.conf	redis-5
redis-6.conf	redis-6

All containers listen on internal port 6379. Their cluster bus ports are 16379 internally.