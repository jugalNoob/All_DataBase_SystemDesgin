import {RegisterGet } from '../../model/student.js'
import { buildStudentQuery } from "./BuilderQuary/quaray.js";

export const cursor=("/users", async (req, res) => {
  try {
    const query = buildStudentQuery(req.query);

    console.log("Query being used:", query);

    const limit = Math.min(Number(req.query.limit) || 10, 50);
    const cursor = req.query.cursor;

    // 🔹 If cursor exists, modify query
    // if (cursor) {
    //   query._id = { $gt: cursor };
    // }


    if (cursor) {
  query._id = { $gt: new mongoose.Types.ObjectId(cursor) };
}
    console.log(cursor )

    console.time("start");

    // 🔥 Fetch limit + 1 to detect hasMore
    const users = await RegisterGet.find(query)
    
      .sort({ _id: 1 })   // Important for cursor pagination
      .limit(limit + 1)
      .lean();

    console.timeEnd("start");

    // 🔹 Detect hasMore
    let hasMore = false;
        console.log(users.length)
        console.log(limit) 

    if (users.length > limit) {
      hasMore = true;
      users.pop(); // remove extra record
    }


    // 🔹 Next Cursor
    const nextCursor =
      users.length > 0 ? users[users.length - 1]._id : null;
console.log(users.length)
      console.log(nextCursor)

    res.json({
      limit,
      count: users.length,
      hasMore,
      nextCursor,
      data: users,
    });

    console.log("FINAL MONGO QUERY:", JSON.stringify(query, null, 2));

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
