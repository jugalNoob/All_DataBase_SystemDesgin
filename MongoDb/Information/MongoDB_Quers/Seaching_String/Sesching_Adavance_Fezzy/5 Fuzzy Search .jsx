Step 5: Fuzzy Search (Typo Handling)

User types:

iphon

Query:

db.products.aggregate([
  {
    $search: {
      text: {
        query: "iphon",
        path: "name",
        fuzzy: {}
      }
    }
  }
])

Atlas can still find:

Apple iPhone 16 Pro