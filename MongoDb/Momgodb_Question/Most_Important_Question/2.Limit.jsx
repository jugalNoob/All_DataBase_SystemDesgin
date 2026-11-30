No. Without an index, MongoDB generally examines all 10,000 documents to find the 10 oldest users. It cannot simply take the first 10 documents and sort them, because those might not be the oldest.
db.manapis.find()
  .sort({ age: 1 })
  .limit(10)


Case 1: Without an index

Suppose your database has these ages in random order:

25, 60, 18, 45, 12, 35, 9, 70, 21, 15, ... 10,000 documents


MongoDB needs to determine which 10 documents have the smallest ages.

10,000 documents


Collection scan

Examine all 10,000 documents


Keep track of the 10 smallest ages during sorting.

Return 10 documents

The 10 oldest? No — the 10 youngest, in ascending age order.


MongoDB can use a top-k sorting strategy to keep only the best 10 candidates during the sort, rather than sorting all 10,000 documents into a complete ordered list. But it still generally has to examine all 10,000 documents.



Case 2: With an index
Create an index:
db.manapis.createIndex({ age: 1 })


Now run:
db.manapis.find()
  .sort({ age: 1 })
  .limit(10)


MongoDB can traverse the age index in ascending order and often stop after finding enough results.
Operation	Without index	With index


Operation	Without index	With index

Documents examined	Usually 10,000	Often close to 10

Separate sorting	Top-k sort, typically	Usually unnecessary


Results returned	10	10