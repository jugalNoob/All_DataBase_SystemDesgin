Example

Suppose you have two collections.

messages
[
  {
    message: "Hi",
    from: 1
  },
  {
    message: "Hello",
    from: 2
  }
]
usermessages
[
  {
    name: "Jugal"
  },
  {
    name: "Karan"
  }
]

Run:

db.messages.aggregate([
  {
    $unionWith: {
      coll: "usermessages"
    }
  }
])

Output:

[
  {
    message: "Hi",
    from: 1
  },
  {
    message: "Hello",
    from: 2
  },
  {
    name: "Jugal"
  },
  {
    name: "Karan"
  }
]

Notice:

First, all documents from messages
Then, all documents from usermessages

They are not merged.