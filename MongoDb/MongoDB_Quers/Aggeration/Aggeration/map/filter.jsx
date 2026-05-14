db.orders.aggregate([
  {
    $project: {
      filteredItems: {
        $filter: {
          input: "$items",
          as: "item",
          cond: { $gt: ["$$item.price", 10] }
        }
      }
    }
  },
  {
    $project: {
      taxedItems: {
        $map: {
          input: "$filteredItems",
          as: "item",
          in: {
            name: "$$item.name",
            priceWithTax: { $multiply: ["$$item.price", 1.18] }
          }
        }
      }
    }
  },
  {
    $project: {
      totalPrice: {
        $reduce: {
          input: "$taxedItems",
          initialValue: 0,
          in: {
            $add: ["$$value", "$$this.priceWithTax"]
          }
        }
      }
    }
  }
])
