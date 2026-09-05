Real Company Example

Suppose you work at an e-commerce company.

Current Order document:

{
  "_id": 1,
  "userId": 100,
  "total": 500
}

Business now wants to support multiple currencies.

New document:

{
  "_id": 1,
  "userId": 100,
  "total": 500,
  "currency": "INR"
}

A safe rollout would be:

Update the application so it works whether currency exists or not.
Deploy the new version.
Run a background migration to add "currency": "INR" to existing orders.
After all documents are updated, make currency required in your validation schema.

This approach avoids downtime and prevents errors while old and new documents coexist.