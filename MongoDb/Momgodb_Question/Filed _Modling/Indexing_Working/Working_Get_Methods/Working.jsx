Yes — conceptually, an index stores the indexed 
field value plus information that lets MongoDB locate the
 document. It does not normally copy the whole document 
 into the index.

For example:

db.users.createIndex({ age: 1 })

Suppose:

Doc 1 → { name: "Jugal", age: 26 }
Doc 2 → { name: "Rahul", age: 22 }
Doc 3 → { name: "Aman",  age: 30 }

The index can be thought of as:

AGE INDEX
────────────────────
22 → reference → Doc 2
26 → reference → Doc 1
30 → reference → Doc 3

So when you search:

db.users.find({ age: 26 })

the flow is:

Query
  ↓
Index
  ↓
find 26
  ↓
document reference
  ↓
actual document
  ↓
return result
Important detail

Don't think of the index as literally storing:

26 → "Doc 1"

as a simple pointer like a JavaScript 
variable. Internally, MongoDB/WiredTiger uses
 its own index representation and record identifiers.
  "Document reference" is the right conceptual model for learning.

Also, an index entry contains the indexed key itself:

age = 26
       +
location/reference information

So the simple mental model is:

Index = indexed field value + way to locate the document.

And in a covered query, MongoDB may not need to fetch the full document at all because the required fields can already be available from the index.