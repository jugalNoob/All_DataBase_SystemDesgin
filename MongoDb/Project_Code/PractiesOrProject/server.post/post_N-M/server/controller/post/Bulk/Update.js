const result = await orders.bulkWrite([
  {
    updateOne: {
      filter: { userId: "U101" },
      update: {
        $set: {
          status: "paid"
        }
      }
    }
  },

  {
    updateOne: {
      filter: { userId: "U102" },
      update: {
        $set: {
          status: "shipped"
        }
      }
    },

  {
    updateOne: {
      filter: { userId: "U103" },
      update: {
        $set: {
          status: "delivered"
        }
      }
    }
  }
]);