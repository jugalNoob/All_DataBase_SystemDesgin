                 COLLECTION
                     │
          Full documents stored
                     │
        ┌────────────┴────────────┐
        │                         │
        ↓                         ↓
   Single Index              Compound Index
        │                         │
   { age: 1 }              { name: 1, age: 1 }
        │                         │
        ↓                         ↓
   AGE ORDERED              NAME → AGE ORDERED
        │                         │
        ↓                         ↓
 age = 26                 name = Jugal
                          name = Jugal + age = 26



                          ask yourself:

1. Did MongoDB use IXSCAN or COLLSCAN?
                ↓
2. How many documents did it examine?
                ↓
3. How many index keys did it examine?
                ↓
4. How many documents did it return?
                ↓
5. How long did it take?
⭐ The one rule you should remember for compound indexes

For { name: 1, age: 1 }, MongoDB organizes the index first by name, then by age within each name. Therefore, the order of fields in a compound index matters.