db.products.aggregate([
  {
    $search: {
      text: {
        query: "apple",
        path: ["name", "brand"]
      }
    }
  }
])