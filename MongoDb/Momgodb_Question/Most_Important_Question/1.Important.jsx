1. What happens internally?

db.manapis.find().sort({age:1})


Suppose your collection contains 10,000 documents.

MongoDB does not necessarily sort all documents first and then find them. 

The execution depends on whether an appropriate index exists.



ase 1: No index on age

1. Read documents

MongoDB scans the collection (10,000 documents).


2. Sort documents

MongoDB sorts the documents by age.


3. Return results

The sorted documents are returned to your application as the cursor is consumed.


For this query, MongoDB typically performs a collection scan 
(COLLSCAN) followed by an in-memory sort.

For 10,000 documents, this is usually manageable, but 
the cost increases as the collection grows. Large sorts may 
exceed the memory limit and require disk use, depending on the
 operation and settings.

2. Case 2: Create an index on age  ::::::::::::::::::::::::::::::::::::::



db.manapis.createIndex({ age: 1 })


Now run:
db.manapis.find().sort({ age: 1 })


MongoDB can use the index to retrieve documents in ascending age order.
1. Read the age index

The index is maintained in sorted order.


2. Traverse the index

MongoDB can read index entries in age order without a separate in-memory sort.


3. Fetch and return documents

MongoDB fetches the corresponding documents as needed.