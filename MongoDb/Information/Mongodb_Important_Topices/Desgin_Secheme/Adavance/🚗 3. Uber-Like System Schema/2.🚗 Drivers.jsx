🚗 Drivers
Driver {
  _id: ObjectId,
  name: String,
  phone: String,

  vehicle: {
    model: String,
    numberPlate: String,
    type: "car" | "bike"
  },

  isAvailable: Boolean,

  location: {
    type: "Point",
    coordinates: [lng, lat]
  },

  rating: Number
}
