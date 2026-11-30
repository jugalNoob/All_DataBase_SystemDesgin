7. Test automatic failover
First, identify which node is a master:
docker exec -it redis-1 redis-cli cluster nodes


Stop one master:
docker stop redis-1


Wait approximately 5–15 seconds, then check from another master:
docker exec -it redis-2 redis-cli cluster info


If quorum is maintained, the replica of the failed master can be promoted.

Restart:
docker start redis-1


Important production notes:
- The cluster bus port must be reachable between all nodes.
- Every advertised node address must be reachable by clients. The internal Docker hostnames in this example work for containers on the same network; host-based clients need suitable address announcements.
- This is a local learning setup, not a production-secure deployment. Do not expose Redis publicly; configure authentication, network restrictions and persistent backups.
- Redis replication is asynchronous, so a failover can lose the latest acknowledged writes.