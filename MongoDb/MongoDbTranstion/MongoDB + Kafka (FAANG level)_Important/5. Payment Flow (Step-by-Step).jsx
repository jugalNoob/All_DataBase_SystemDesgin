🔁 5. Payment Flow (Step-by-Step)
👉 Step 1: API Request
User → POST /pay


Example:

{
  "fromUser": "U1",
  "toUser": "U2",
  "amount": 500
}

👉 Step 2: Write INIT state in MongoDB
Transactions.insert({
  transactionId: "T123",
  status: "INIT"
})

👉 Step 3: Publish Kafka Event
topic: payment-init
message:
{
  transactionId,
  fromUser,
  toUser,
  amount
}
