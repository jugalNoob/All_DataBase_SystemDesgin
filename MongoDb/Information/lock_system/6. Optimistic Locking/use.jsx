Where Optimistic Locking is Used?
1. User Profile Update
Change name
Change email
Update address

Very common.

2. Social Media
Like count
Post edits
Comments update

Many users, rare conflicts.

3. CMS (Content Management System)
Blog editing
Article updates
4. MongoDB / Document Update

Example document:

{
  "_id": 1,
  "name": "John",
  "version": 3
}

Update condition:

db.users.updateOne(
  { _id: 1, version: 3 },
  {
    $set: { name: "John Kumar" },
    $inc: { version: 1 }
  }
);

If version changed → update fails.