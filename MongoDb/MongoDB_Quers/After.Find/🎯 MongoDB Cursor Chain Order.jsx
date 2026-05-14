🎯 MongoDB Cursor Chain Order

Typical order:

find → sort → skip → limit


Example

db.main.find()
.sort({age:-1})
.skip(10)
.limit(10)
.pretty()
