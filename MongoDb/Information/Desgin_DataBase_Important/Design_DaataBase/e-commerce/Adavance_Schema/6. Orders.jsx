6. Orders
{
   _id:ObjectId(),

   orderNumber:"ORD10001",

   userId:ObjectId(),

   items:[
      {
         productId:ObjectId(),
         title:"iPhone 16",
         quantity:2,
         price:120000,
         total:240000
      }
   ],

   shippingAddress:{
      city:"Jammu",
      state:"J&K"
   },

   paymentMethod:"UPI",

   paymentStatus:"PAID",

   orderStatus:"SHIPPED",

   totalAmount:240000,

   createdAt:ISODate()
}

Notice that product details are copied into the order. Even if the product price changes later, old orders remain correct.