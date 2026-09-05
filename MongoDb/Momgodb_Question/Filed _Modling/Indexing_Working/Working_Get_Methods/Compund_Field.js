Yes. Think of a compound index like a dictionary.

Suppose:

db.users.createIndex({ name: 1, age: 1 })

It means:

First arrange by name, then arrange by age inside each name.

Imagine this index
NAME
│
├── Jugal
│    ├── 22
│    ├── 26
│    └── 30
│
├── Rahul
│    ├── 22
│    └── 30
│
└── Ravi
     └── 22
1. Search name
{ name: "Jugal" }

MongoDB says:

Go to name
   ↓
Find Jugal
   ↓
Done ✅

Because name is the first field.

2. Search name + age
{
  name: "Jugal",
  age: 26
}

MongoDB says:

Go to name
   ↓
Find Jugal
   ↓
Go inside Jugal's ages
   ↓
Find 26
   ↓
Document ✅

Very efficient.

3. Search only age
{ age: 26 }

Now MongoDB asks:

Where is age = 26?

Jugal → 26
Rahul → ?
Ravi  → ?

The problem is that age is not the first thing the index is organized by.

The index is organized like:

name → age

NOT:

age → name

So MongoDB cannot efficiently jump directly to:

age = 26

❌ Not a good use of { name: 1, age: 1 }.

The easiest rule to remember

For:

{ name: 1, age: 1 }

Think:

name → age

Therefore:

name              ✅
name + age        ✅
age                ❌

This is called the prefix rule.

Simple real-life example

Think of a library organized like:

AUTHOR
  ↓
  ├── Amit
  │    ├── Book 1
  │    ├── Book 2
  │
  ├── Rahul
  │    ├── Book 1
  │    └── Book 2

If I say:

Find Rahul's Book 2

Easy:

Rahul → Book 2 ✅

But if I say:

Find Book 2

You don't know which author section to enter first:

Amit → Book 2
Rahul → Book 2
...

That's basically why the first field of a compound index is so important.