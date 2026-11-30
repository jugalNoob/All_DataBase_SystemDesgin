4. Initialize the replica set
Open the MongoDB shell inside the first container:
docker exec -it mongone mongosh


Run this command inside mongosh:
rs.initiate({
  _id: "rs0",
  members: [
    { _id: 0, host: "mongone:27017" },
    { _id: 1, host: "mongotwo:27017" },
    { _id: 2, host: "mongothree:27017" }
  ]
});


Important: Use the Docker service names (mongone, mongotwo, mongothree) for communication between replica-set members, not the host-mapped ports.

Check the status:
rs.status()


Check which member is primary:
rs.isMaster()


Look for ismaster: true in the output. The primary is elected automatically, so mongone is not guaranteed to become primary.