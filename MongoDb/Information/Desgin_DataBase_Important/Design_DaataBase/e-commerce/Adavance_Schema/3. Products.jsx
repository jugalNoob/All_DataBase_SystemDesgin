3. Products
{
   _id:ObjectId(),

   title:"iPhone 16 Pro",

   description:"Apple smartphone",

   category:ObjectId(),

   brand:"Apple",

   price:120000,

   discountPrice:115000,

   sku:"IPH16PRO256",

   stock:50,

   images:[
      "img1.jpg",
      "img2.jpg"
   ],

   specifications:{
      ram:"8GB",
      storage:"256GB",
      color:"Black"
   },

   averageRating:4.8,

   totalReviews:152,

   status:"ACTIVE",

   createdAt:ISODate(),

   updatedAt:ISODate()
}