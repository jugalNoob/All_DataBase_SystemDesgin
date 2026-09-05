Real Node.js Project

Suppose you're building an e-commerce website.

Version 1

{
 "product":"iPhone",
 "price":70000
}

Business says

"We also need GST."

New products

{
 "product":"iPhone",
 "price":70000,
 "gst":18
}

Old products

{
 "product":"Samsung",
 "price":50000
}
Evolution

Backend

const gst = product.gst || 0;

Works for both.

No error.

Old documents

✔

New documents

✔

That's

Schema Evolution.

Migration

Later

Manager says

Every product must have GST.

Run

db.products.updateMany(
 {},
 {
   $set:{
      gst:18
   }
 }
)

Now

Every document has GST.

That's

Schema Migration.

SQL Example

Old table

id

name

Need email.

Run

ALTER TABLE users
ADD email VARCHAR(100);

This changes the table.

Migration.

But notice

Old rows

id

name

email=NULL

Need updating too.

Another migration.

SQL does not naturally support documents with different structures, so schema evolution is much more limited.