📍 Ride Request
Ride {
  _id: ObjectId,

  riderId: ObjectId,
  driverId: ObjectId,

  pickupLocation: {
    type: "Point",
    coordinates: [lng, lat]
  },

  dropLocation: {
    type: "Point",
    coordinates: [lng, lat]
  },

  status: "requested" | "accepted" | "ongoing" | "completed" | "cancelled",

  fare: Number,

  createdAt: Date
}
