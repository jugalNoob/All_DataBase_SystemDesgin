Yes, exactly.

Suppose you have:

{
  name: "Jugal",
  skills: ["NodeJS", "Redis", "MongoDB"]
}

And you create:

db.users.createIndex({ skills: 1 })

MongoDB creates a Multikey Index automatically because skills is an array.

Internally, MongoDB indexes each array element separately:

NodeJS
Redis
MongoDB

Think of it like:

Index
-----
NodeJS   -> Document A
Redis    -> Document A
MongoDB  -> Document A

So when you query:

db.users.find({
  skills: "Redis"
})

MongoDB can use the index directly instead of scanning every document.

Why Multiple Arrays Are a Problem

Suppose:

{
  skills: ["NodeJS", "Redis"],
  hobbies: ["Cricket", "Music"]
}

If MongoDB allowed:

db.users.createIndex({
  skills: 1,
  hobbies: 1
})

Internally it would need to create combinations like:

(NodeJS, Cricket)
(NodeJS, Music)
(Redis, Cricket)
(Redis, Music)

For larger arrays:

skills: 100 values
hobbies: 100 values

MongoDB would need:

100 × 100 = 10,000 index entries

for a single document.

With many documents, the index size could explode.

That's why MongoDB restricts compound multikey indexes involving multiple array fields.

Allowed
{
  age: 25,
  skills: ["NodeJS", "Redis"]
}
db.users.createIndex({
  age: 1,
  skills: 1
})

✅ One normal field (age)
✅ One array field (skills)

This is valid.

Easy Rule for Interviews
Normal Field + Array Field      ✅ Allowed

Array Field + Array Field       ❌ Not Allowed

Examples:

{ age: 1, skills: 1 }          // ✅

{ city: 1, tags: 1 }           // ✅

{ skills: 1, hobbies: 1 }      // ❌

{ tags: 1, categories: 1 }     // ❌

When you create an index on a single array field like:

db.users.createIndex({ skills: 1 })

MongoDB automatically converts it into a Multikey Index and indexes every element (NodeJS, Redis, MongoDB) individually. This is one of the most common MongoDB indexing concepts asked in interviews.