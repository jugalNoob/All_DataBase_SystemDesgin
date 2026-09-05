Step 6: Autocomplete

Index field as autocomplete type, then:

db.products.aggregate([
  {
    $search: {
      autocomplete: {
        query: "app",
        path: "name"
      }
    }
  }
])

Results:

Apple iPhone 16 Pro
Apple MacBook Pro