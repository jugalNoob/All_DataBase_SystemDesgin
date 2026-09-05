Q age is indexing and but name is not index 


The age index finds candidate documents. 
Then MongoDB checks name in the actual documents.
Your flow is correct:

Query
{
  age: 26,
  name: "Jugal"
}
       │
       ▼
   AGE INDEX
       │
       │ find age = 26
       ▼
┌───────────────┐
│ Doc 1         │
│ Doc 2         │
└───────────────┘
       │
       ▼
Go to actual documents
       │
       ├── Doc 1 → { name: "Jugal", age: 26 }
       │              ↓
       │           name = Jugal ✅
       │
       └── Doc 2 → { name: "Rahul", age: 26 }
                      ↓
                   name = Jugal ❌
       │
       ▼
Final result
       │
       ▼
Doc 1 → Jugal, 26

So think of the age index as a filtering shortcut:

AGE INDEX
   ↓
Find age = 26
   ↓
Get candidate document references
   ↓
Read actual documents
   ↓
Check name = "Jugal"
   ↓
Return matching documents
Why a compound index can be better

With:

db.users.createIndex({
  age: 1,
  name: 1
})

the index itself contains both:

age → name → document reference

26 → Jugal → Doc 1
26 → Rahul → Doc 2
30 → Aman  → Doc 3
22 → Ravi  → Doc 4

Then MongoDB can narrow the search using both age and name before fetching the document.

So:

Only age index:

age index
   ↓
age = 26
   ↓
Doc 1 + Doc 2
   ↓
check name in documents
   ↓
Doc 1 ✅

versus:

Compound index:

age + name index
      ↓
age = 26
      ↓
name = Jugal
      ↓
Doc 1

That's the core difference.