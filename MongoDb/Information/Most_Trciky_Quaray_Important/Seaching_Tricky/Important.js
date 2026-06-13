19. Search API Query (Most Common)


db.manapis.find({
  $or: [
    { name: /ju/i },
    { email: /ju/i },
    { country: /ju/i }
  ]
})

Used in:



db.manapis.find({
  $or: [
    { name: /^ju/i },
    { email: /^ju/i },
    { country: /^ju/i }
  ]
})

Used in:


9. Email Search
db.manapis.find({
  email: /gmail/i
})