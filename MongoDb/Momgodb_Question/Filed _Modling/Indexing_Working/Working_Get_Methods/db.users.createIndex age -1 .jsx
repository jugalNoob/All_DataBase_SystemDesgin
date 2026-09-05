Yes. ✅ Exactly.

db.users.createIndex({ age: -1 })

means the index is ordered by age descending.

Conceptually:

Age Index
────────────
40 → document
30 → document
20 → document
10 → document
Remember:
{ age: 1 }   // ASC
10
20
30
40

And:

{ age: -1 }  // DESC
40
30
20
10
One important point

-1 doesn't mean "negative age." 😄

It means:

Store/traverse the index in descending order for that field.