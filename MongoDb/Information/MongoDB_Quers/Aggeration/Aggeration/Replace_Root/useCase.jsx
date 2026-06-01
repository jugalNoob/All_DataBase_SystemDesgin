Real Company Use Cases
1. $lookup + $unwind + $replaceRoot

Very common.

Users
   ↓
$lookup Orders
   ↓
$unwind Orders
   ↓
$replaceRoot

Return only order documents.

2. Analytics Dashboards

Nested documents:

{
  user: {
    city: "Delhi",
    age: 25
  }
}

Convert to:

{
  city: "Delhi",
  age: 25
}

for reporting.

3. Event Processing

Kafka/Event documents:

{
  metadata: {...},
  payload: {
    orderId: 123,
    amount: 500
  }
}

Use:

{
  $replaceRoot: {
    newRoot: "$payload"
  }
}

Result:

{
  orderId: 123,
  amount: 500
}

Much easier to process.