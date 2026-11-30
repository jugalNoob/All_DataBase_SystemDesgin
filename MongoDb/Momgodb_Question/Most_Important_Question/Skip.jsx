Your query:
db.manapis.find()
  .sort({ age: 1 })
  .skip(2)
  .limit(10)


1. Without an index
Suppose the ages in sorted order are:
[10, 12, 15, 18, 20, 22, 25, 30, 35, 40, 45, 50, ...]


MongoDB typically:

1. Scan the collection

Examine all 10,000 documents to determine the sorted order.




2. Skip 2 results

Skip ages 10 and 12.




3. Return 10 results

Ages 15 through 40 in this example.


MongoDB may use a top-k sort for the 12 required results (2 skipped + 10 returned), rather than fully sorting all 10,000 documents. It still generally examines the whole collection.






2. With an index on age
db.manapis.createIndex({ age: 1 });


MongoDB can traverse the index in ascending order:
Index: 10 → 12 → 15 → 18 → 20 → 22 → ...

Skip:  10, 12
Return: 15, 18, 20, 22, 25, 30, 35, 40, ...


It can skip the first two index entries and then fetch the next ten documents. It doesn't need to scan the entire collection just to sort the results.
3. Important: large skip values
For example:
db.manapis.find()
  .sort({ age: 1 })
  .skip(100000)
  .limit(10);


Even with an index, MongoDB must traverse past the first 100,000 results before returning the next 10, assuming that many entries exist.

For deep pagination, range-based pagination is often more efficient.
db.manapis.find({ age: { $gt: 30 } })
  .sort({ age: 1 })
  .limit(10);


This example continues after age 30, though if multiple users have age 30, a unique tie-breaker such as _id is needed for reliable pagination.

Remember: skip() skips results, not the work required to find and order those results. An index helps with sorting, but a large skip() can still be expensive.