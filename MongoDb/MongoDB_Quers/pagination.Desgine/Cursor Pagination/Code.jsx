app.get("/users", async (req, res) => {

 const limit = parseInt(req.query.limit) || 10
 const cursor = req.query.cursor

 let query = {}

 if (cursor) {
   query._id = { $gt: cursor }
 }

 const users = await User.find(query)
   .sort({ _id: 1 })
   .limit(limit)

 const nextCursor =
   users.length ? users[users.length - 1]._id : null

 res.json({
   data: users,
   nextCursor
 })

})


Client
   |
   | GET /users?cursor=5
   v
Node.js API
   |
   v
MongoDB
   |
   v
Return next users

