
Performance Considerations

$setWindowFields is expensive.

Because MongoDB may:

sort large datasets
hold windows in RAM
scan nearby documents



n Tips
1. Use $match first
[
  { $match: {} },

  {
    $setWindowFields: {}
  }
]
2. Create indexes for sortBy

Example:

db.sales.createIndex({
  day: 1
})
3. Reduce document size

Use:

$project

before window stage.