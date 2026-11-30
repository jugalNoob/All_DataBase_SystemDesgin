4. Start Redis Cluster
Run:
docker compose up -d


Check containers:
docker ps


Check cluster:
docker exec -it redis-1 redis-cli cluster nodes


Check cluster information:
docker exec -it redis-1 redis-cli cluster info


Expected:
cluster_state:ok
cluster_slots_assigned:16384
cluster_slots_ok:16384
cluster_known_nodes:6