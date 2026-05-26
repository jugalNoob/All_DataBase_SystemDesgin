💳 Payment
Payment {
  _id: ObjectId,
  rideId: ObjectId,

  amount: Number,
  method: "cash" | "card" | "upi",

  status: "pending" | "success" | "failed",

  createdAt: Date
}

🚀 Scaling idea:
Drivers → geospatial index (2dsphere)
Ride matching → Redis + geo queries
Ride status → real-time WebSockets
Payment → idempotency required