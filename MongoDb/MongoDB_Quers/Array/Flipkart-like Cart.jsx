Perfect 🔥 — let’s build a Flipkart-like Cart Calculation System using MongoDB Aggregation ($filter + $map + $reduce)
👉 This is real production-level logic used in e-commerce 🚀

🛒 1. Data Model (Realistic)
// users collection
{
  _id: 1,
  name: "Jugal",
  cart: [
    { productId: 101, price: 1000, qty: 2, discount: 10, inStock: true },
    { productId: 102, price: 500, qty: 1, discount: 0, inStock: false },
    { productId: 103, price: 2000, qty: 1, discount: 20, inStock: true }
  ]
}

🎯 Goal

👉 Build API to return:

Only in-stock items

Apply discount

Calculate:

total items

total price

total discount

final payable amount

🚀 2. Full Aggregation Pipeline
db.users.aggregate([
  {
    $match: { _id: 1 }
  },
  {
    $project: {
      cartSummary: {
        $reduce: {
          input: {
            $map: {
              input: {
                $filter: {
                  input: "$cart",
                  as: "item",
                  cond: { $eq: ["$$item.inStock", true] }
                }
              },
              as: "item",
              in: {
                totalPrice: {
                  $multiply: ["$$item.price", "$$item.qty"]
                },
                discountAmount: {
                  $multiply: [
                    { $multiply: ["$$item.price", "$$item.qty"] },
                    { $divide: ["$$item.discount", 100] }
                  ]
                },
                finalPrice: {
                  $subtract: [
                    { $multiply: ["$$item.price", "$$item.qty"] },
                    {
                      $multiply: [
                        { $multiply: ["$$item.price", "$$item.qty"] },
                        { $divide: ["$$item.discount", 100] }
                      ]
                    }
                  ]
                },
                qty: "$$item.qty"
              }
            }
          },
          initialValue: {
            totalItems: 0,
            totalPrice: 0,
            totalDiscount: 0,
            finalAmount: 0
          },
          in: {
            totalItems: { $add: ["$$value.totalItems", "$$this.qty"] },
            totalPrice: { $add: ["$$value.totalPrice", "$$this.totalPrice"] },
            totalDiscount: { $add: ["$$value.totalDiscount", "$$this.discountAmount"] },
            finalAmount: { $add: ["$$value.finalAmount", "$$this.finalPrice"] }
          }
        }
      }
    }
  }
]);

📊 3. Output
{
  cartSummary: {
    totalItems: 3,
    totalPrice: 4000,
    totalDiscount: 600,
    finalAmount: 3400
  }
}

🧠 4. Step-by-Step Breakdown
✅ Step 1: $filter
$filter → remove out-of-stock items

✅ Step 2: $map
$map → calculate per item:
- totalPrice
- discount
- finalPrice

✅ Step 3: $reduce
$reduce → combine all items into:
- totalItems
- totalPrice
- finalAmount

⚡ 5. Real API (Node.js)
app.get("/cart/:userId", async (req, res) => {
  const userId = Number(req.params.userId);

  const data = await User.aggregate([
    { $match: { _id: userId } },
    // pipeline above
  ]);

  res.json(data[0]);
});

🔥 6. Add More Features (Production Level)
✅ Coupon System
finalAmount: { $subtract: ["$finalAmount", 200] }

✅ Tax (GST)
tax: { $multiply: ["$finalAmount", 0.18] }

✅ Delivery Charges
delivery: {
  $cond: [{ $gt: ["$finalAmount", 500] }, 0, 50]
}

🧠 7. Performance Strategy
❌ Problem

Aggregation on large carts = slow

✅ Solution

👉 Use:

Redis caching for cart summary

Pre-compute totals (denormalization)

🎯 8. Interview Answer

If asked:

👉 “How would you design cart calculation system?”

Say:

“I would use MongoDB aggregation with $filter to remove invalid items, $map to compute per-item values, and $reduce to calculate totals, and cache results using Redis for performance.”

🧠 9. Architecture (High Level)
Client → Node.js API → MongoDB (Aggregation)
                      → Redis (cache)

🔥 Final Result

👉 You now know:

✔ Real e-commerce backend logic
✔ Advanced aggregation
✔ Scalable design thinking

🚀 If you want next level

I can build:

✅ Full Flipkart backend system (cart + order + payment)
✅ Add Kafka for order processing
✅ Add Redis + caching strategy

Just say: “build full e-commerce backend” 🛒🔥