5. Test replication
Insert a document into the primary.
use school

db.students.insertOne({
  name: "Jugal",
  age: 23
})


Now connect to the second container from another terminal:
docker exec -it mongotwo mongosh


Inside its shell, enable secondary reads:
rs.secondaryOk()

use school

db.students.find()


You should see the inserted document after replication catches up.
6. How replication works
P