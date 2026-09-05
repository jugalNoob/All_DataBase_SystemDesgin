Example Document
{
  _id: ObjectId("..."),
  fileName: "iphone.jpg",
  url: "https://res.cloudinary.com/demo/image/upload/iphone.jpg",
  publicId: "products/iphone",
  size: 254000,
  mimeType: "image/jpeg",
  uploadedBy: ObjectId("userId"),
  createdAt: ISODate(),
  updatedAt: ISODate()
}
If images belong to products

Instead of a separate collection, you can embed them in the Product schema:

images: [
  {
    url: String,
    publicId: String,
    alt: String
  }
]

Example:

{
  name: "iPhone 16",
  price: 120000,
  images: [
    {
      url: "https://.../front.jpg",
      publicId: "products/front",
      alt: "Front View"
    },
    {
      url: "https://.../back.jpg",
      publicId: "products/back",
      alt: "Back View"
    }
  ]
}

Which approach to choose?

Embed images inside Product if images are used only by that product (most e-commerce applications).
Use a separate Image collection if the same images are shared across multiple entities (products, users, categories, banners) or if you need independent image management.