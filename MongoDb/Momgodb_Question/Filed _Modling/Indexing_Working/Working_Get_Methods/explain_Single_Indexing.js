Yes — your understanding is basically correct. 
Let me make one important correction and then show 
exactly what happens.


Q index key first then Document?
Index search checks the indexed key first, then uses the document
 reference to fetch the document when necessary.


What happens when you create this?
db.users.createIndex({ age: 1 })

MongoDB creates a separate index data 
structure associated with the collection.

Conceptually:

users collection
────────────────────────────────
Document 1 → { Jugal, jugal@gmail.com, 26 }
Document 2 → { Rahul, rahul@gmail.com, 22 }
Document 3 → { Aman, aman@gmail.com, 30 }
Document 4 → { Ravi, ravi@gmail.com, 22 }


             +
             │
             ▼

AGE INDEX
────────────────────────────
22 → Document 2
22 → Document 4
26 → Document 1
30 → Document 3

The index is sorted by age because you created:

{ age: 1 }

1 means ascending order.

Without the index

Suppose you run:

db.users.find({ age: 22 })

MongoDB may need to scan the collection:

Document 1 → age 26 ❌
Document 2 → age 22 ✅
Document 3 → age 30 ❌
Document 4 → age 22 ✅

Conceptually:

COLLECTION SCAN

1 → 2 → 3 → 4

As the collection becomes huge:

1 million documents
      ↓
10 million documents
      ↓
100 million documents

A collection scan can become expensive.

With the index

... :::: ::: 

MongoDB can use the age index:

AGE INDEX

22 → Document 2
22 → Document 4
26 → Document 1
30 → Document 3

For:

db.users.find({ age: 22 })

MongoDB can navigate the index to the 22 entries:

             AGE INDEX
                 │
                 ▼
                22
              /    \
             /      \
       Document 2  Document 4

So it doesn't have to scan every
 document just to find which
  documents have age 22.

One important correction

Don't think of the index as simply:

"MongoDB stores age numbers in another memory."

More accurately:

MongoDB
   │
   ├── Collection
   │     ├── Document 1
   │     ├── Document 2
   │     ├── Document 3
   │     └── Document 4
   │
   └── Index
         ├── age = 22 → reference to Document 2
         ├── age = 22 → reference to Document 4
         ├── age = 26 → reference to Document 1
         └── age = 30 → reference to Document 3



The actual MongoDB index is more
sophisticated than this simplified picture;
MongoDB uses a B-tree-like index structure
(specifically, WiredTiger's B-tree implementation).

Why is indexing faster?

Because the index gives MongoDB an 
organized structure to search.

WITHOUT INDEX

1 → 2 → 3 → 4 → 5 → 6 → ... → 1,000,000
          scan many documents


WITH INDEX

                 INDEX
                   │
             find age = 22
                   │
                   ▼
              matching keys
                   │
                   ▼
             document locations

And yes, the index consumes additional
 storage/memory/cache resources. That's the trade-off:


Index
  ↓
More storage
  ↓
More write/update work
  ↓
Faster suitable queries

So your statement can be refined to:

An index is a separate, organized data structure
 that stores indexed field values along with references
  to the corresponding documents. MongoDB can use that 
  structure to locate matching documents without scanning
   the entire collection.