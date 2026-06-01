Real Production Use Cases
1. CSV/Excel Import

Upload a file with 10,000 products.

Product 1
Product 2
Product 3
...
Product 10000

Instead of:

insertOne()
insertOne()
insertOne()

Use:

bulkWrite([
  { insertOne: {...} },
  { insertOne: {...} },
  ...
])

Very common in admin panels.

2. E-Commerce Inventory Update

Order placed:

Laptop qty -1
Mouse qty -1
Keyboard qty -1
await Product.bulkWrite([
{
  updateOne:{
    filter:{ _id:laptopId },
    update:{ $inc:{ stock:-1 } }
  }
},
{
  updateOne:{
    filter:{ _id:mouseId },
    update:{ $inc:{ stock:-1 } }
  }
},
{
  updateOne:{
    filter:{ _id:keyboardId },
    update:{ $inc:{ stock:-1 } }
  }
}
]);

One DB call updates all products.

3. Kafka Consumer (Very Common)

You are already learning Kafka.

Consumer receives:

1000 events

Bad:

for(const event of messages){
   await User.updateOne(...)
}

Better:

const operations = messages.map(msg => ({
  updateOne:{
    filter:{ _id: msg.userId },
    update:{ $set:{ lastSeen: msg.time } }
  }
}));

await User.bulkWrite(operations);

This is a common pattern in event-driven systems.

4. Notification System

Send notifications to many users.

User A
User B
User C
...

After sending:

bulkWrite([
 {
   updateOne:{
      filter:{_id:userA},
      update:{ $set:{ sent:true } }
   }
 },
 ...
])
5. Analytics / Counters

Update multiple counters:

Page Views
Likes
Shares
Comments
bulkWrite([
 {
   updateOne:{
      filter:{ type:"views" },
      update:{ $inc:{ count:1 } }
   }
 },
 {
   updateOne:{
      filter:{ type:"likes" },
      update:{ $inc:{ count:1 } }
   }
 }
]);
Types of Operations in bulkWrite
Insert
{
  insertOne:{
    document:{
      name:"Jugal"
    }
  }
}
Update
{
  updateOne:{
    filter:{ _id:1 },
    update:{ $set:{ age:25 } }
  }
}
Delete
{
  deleteOne:{
    filter:{ _id:1 }
  }
}
Replace
{
  replaceOne:{
    filter:{ _id:1 },
    replacement:{
      name:"New User"
    }
  }
}
Ordered vs Unordered
Ordered (Default)
await User.bulkWrite(ops, {
  ordered: true
});

If operation 5 fails:

1 ✅
2 ✅
3 ✅
4 ✅
5 ❌
STOP

Remaining operations won't run.

Unordered
await User.bulkWrite(ops, {
  ordered: false
});
1 ✅
2 ❌
3 ✅
4 ✅
5 ✅

MongoDB continues processing others.

Used for bulk imports where one bad record shouldn't stop everything.