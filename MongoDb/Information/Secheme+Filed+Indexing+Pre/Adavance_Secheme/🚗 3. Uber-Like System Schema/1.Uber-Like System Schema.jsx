🚗 3. Uber-Like System Schema
🧠 Core idea
Real-time matching
Geo queries
High write + real-time updates
👤 Users (Rider)
Rider {
  _id: ObjectId,
  name: String,
  phone: String,

  rating: Number,
  totalRides: Number,

  location: {
    type: "Point",
    coordinates: [lng, lat]
  }
}