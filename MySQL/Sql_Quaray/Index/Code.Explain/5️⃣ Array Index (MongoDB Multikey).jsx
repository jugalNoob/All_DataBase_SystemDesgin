5️⃣ Array Index (MongoDB Multikey)

Used when field contains arrays.

Example Data
{
  "name": "Ram",
  "skills": ["nodejs", "mongodb", "redis"]
}
Create Index
db.users.createIndex({ skills: 1 })
Query
db.users.find({
   skills: "nodejs"
})

Fast search on array values.

Real Usage
tags
skills
categories
hashtags