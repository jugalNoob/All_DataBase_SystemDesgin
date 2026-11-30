This will not work as you expect:

db.manapis.updateMany(
  { age: { $gt: 20 } },
  { $set: { status: "active" } }
).limit(10)
If you want to update only 10 documents

Use find().limit() to get the _ids first, then update those documents:

const ids = db.manapis
  .find({ age: { $gt: 20 } }, { _id: 1 })
  .limit(10)
  .toArray()
  .map(doc => doc._id);

db.manapis.updateMany(
  { _id: { $in: ids } },
  { $set: { status: "active" } }
);
Simple idea
find()
  ↓
limit(10)
  ↓
get 10 _ids
  ↓
updateMany({_id: {$in: ids}})
  ↓
update only those 10
Alternative: updateOne()

If you only need one matching document:

db.manapis.updateOne(
  { age: { $gt: 20 } },
  { $set: { status: "active" } }
);

Important: updateMany() means "update all documents matching the filter." There is no native limit option for it.