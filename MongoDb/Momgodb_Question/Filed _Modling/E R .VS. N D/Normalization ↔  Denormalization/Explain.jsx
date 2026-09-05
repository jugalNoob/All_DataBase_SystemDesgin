1. Normalization

Suppose you have:

Orders

orderId | userName | userEmail | product
1       | Jugal    | a@gmail  | Laptop
2       | Jugal    | a@gmail  | Mouse
3       | Jugal    | a@gmail  | Keyboard

Notice:

Jugal + a@gmail

is repeated.

Normalized design

Separate the data:

users
----------------
userId | name | email
1      | Jugal| a@gmail
orders
-------------------------
orderId | userId | product
1       | 1      | Laptop
2       | 1      | Mouse
3       | 1      | Keyboard

Now:

users
  ↓
userId
  ↓
orders

User information is stored once.

Why normalize?

Because it reduces:

duplicate data
storage
update problems
inconsistent data