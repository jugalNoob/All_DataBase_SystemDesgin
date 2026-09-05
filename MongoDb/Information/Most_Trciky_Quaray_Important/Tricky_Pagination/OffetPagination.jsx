Page 1
let page = 1;
let limit = 10;

let skip = (page - 1) * limit; // 0

Page 1 → skip 0
Page 2 → skip 10
Page 3 → skip 20
Page N → (page - 1) * limit


1::Quaray 

db.manapis.find({}).sort({age:1}).skip(0).limit(10) 


2::Pagination 


const page = Number(req.query.page) || 1;

const limit = Number(req.query.limit) || 10;

const skip = (page - 1) * limit;

const users = await User.find()
  .sort({ age: 1 })
  .skip(skip)
  .limit(limit);




let hasNextPage = false;

if (users.length > limit) {
  hasNextPage = true;
  users.pop(); // remove extra document
}


return {
  data: users,
  hasNextPage
};



Now:

return {
  data: users,
  hasNextPage
};
Why?

Suppose page size is 10.

Page 1 fetches 11 docs:

1 2 3 4 5 6 7 8 9 10 11

Since the 11th document exists:

hasNextPage = true

Remove it:

users.pop()

Return only: