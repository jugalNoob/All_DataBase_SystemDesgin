Yes. If you want to design MongoDB using 
the same Student example, think of it like this:

MongoDB Design
MongoDB Database
│
└── school
     │
     └── students          ← Collection
          │
          ├── Document 1
          │    {
          │      _id: 1,
          │      name: "Jugal",
          │      age: 22,
          │      city: "Jammu"
          │    }
          │
          ├── Document 2
          │    {
          │      _id: 2,
          │      name: "Amit",
          │      age: 23,
          │      city: "Delhi"
          │    }
          │
          └── Document 3
               {
                 _id: 3,
                 name: "Rahul",
                 age: 21,
                 city: "Mumbai"
               }
SQL vs MongoDB
SQL	MongoDB
Database	Database
Table	Collection
Row	Document
Column	Field