{
  _id: ObjectId(),
  name: "Jugal Sharma",
  email: "jugal@gmail.com",
  password: "hashedPassword",
  phone: "9876543210",

  addresses: [
    {
      _id: ObjectId(),
      type: "Home",
      city: "Jammu",
      state: "J&K",
      country: "India",
      pincode: "180001"
    }
  ],

  wishlist: [
    ObjectId("productId1"),
    ObjectId("productId2")
  ],

  createdAt: ISODate(),
  updatedAt: ISODate()
}