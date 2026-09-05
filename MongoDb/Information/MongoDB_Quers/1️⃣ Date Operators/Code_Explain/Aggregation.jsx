Using in Aggregation

Suppose you want to display the year and month for every event.

db.events.aggregate([
  {
    $project: {
      name: 1,
      year: {
        $year: "$eventDate"
      },
      month: {
        $month: "$eventDate"
      },
      day: {
        $dayOfMonth: "$eventDate"
      }
    }
  }
])

Output

[
  {
    name: "Conference",
    year: 2024,
    month: 3,
    day: 15
  },
  {
    name: "Workshop",
    year: 2024,
    month: 6,
    day: 20
  },
  {
    name: "Meeting",
    year: 2025,
    month: 3,
    day: 15
  }
]