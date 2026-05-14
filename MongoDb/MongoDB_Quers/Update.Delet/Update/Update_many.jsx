db.manapis.updateMany(
  { price: 138 },
  {
    $set: { age: 46 },
    $inc: { price: 1 }
  }
)




🔼 $inc – Increment Operator
db.dataall.updateMany(
  {},
  { $inc: { qty: 2 } }
)

🔥 What this does
{} → matches all documents
$inc: { qty: 2 } → increases qty by 2 for every document

