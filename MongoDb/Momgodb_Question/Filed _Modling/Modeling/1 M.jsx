1:M

1:M

Usually two collections:

users             orders
------            ------
_id      1 ──── M  _id
name              userId
                  amount

Example:

User 1
 ├── Order 101
 ├── Order 102
 └── Order 103

So 1:M often uses two collections, but it can also be embedded in one collection.

