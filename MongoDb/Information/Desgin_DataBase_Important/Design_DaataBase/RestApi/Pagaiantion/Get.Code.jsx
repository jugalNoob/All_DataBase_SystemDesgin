 const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Number(req.query.limit) || 10, 50);
    const skip = (page - 1) * limit;

    15. Pagination

First 5 users:

db.manapis.find()
.skip(0)
.limit(5)

Second page:

db.manapis.find()
.skip(5)
.limit(5)

REST API style:

const page = 2;
const limit = 5;

db.manapis.find()
.skip((page - 1) * limit)
.limit(limit);