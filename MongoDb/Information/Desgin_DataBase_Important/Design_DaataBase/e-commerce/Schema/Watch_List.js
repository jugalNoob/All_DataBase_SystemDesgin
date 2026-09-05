import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {

      userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true,
        },


            productId: {
              type: mongoose.Schema.Types.ObjectId,
              ref: "Product",
              required: true,
            },
        
        }
);

export default mongoose.model("Product", productSchema);


{
   _id:ObjectId(),

   userId:ObjectId(),

   items:[
      {
         productId:ObjectId(),
         variantId:ObjectId(),
         quantity:2,
         price:120000
      }
   ],

   totalAmount:240000,

   updatedAt:ISODate()
}