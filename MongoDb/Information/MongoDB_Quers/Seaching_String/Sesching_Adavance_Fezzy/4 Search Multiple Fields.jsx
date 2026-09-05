Step 4: Search Multiple Fields
db.products.aggregate([
  {
    $search: {
      text: {
        query: "apple",
        path: ["name", "category"]
      }
    }
  }
])