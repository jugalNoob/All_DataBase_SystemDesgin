8️⃣ Sparse Index (MongoDB)

Indexes only documents having field.

Example

Some users have phone:

{ "name": "Ram", "phone": "999999" }

Some do not:

{ "name": "Aman" }
Create Sparse Index
db.users.createIndex(
   { phone: 1 },
   { sparse: true }
)
Meaning

Documents without phone ignored