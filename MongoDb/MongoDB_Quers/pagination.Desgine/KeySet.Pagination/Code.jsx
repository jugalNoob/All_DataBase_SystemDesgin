app.get("/posts", async (req,res)=>{

 const limit = parseInt(req.query.limit) || 10
 const cursor = req.query.cursor

 let query = {}

 if(cursor){
   query.createdAt = { $lt:new Date(cursor) }
 }

 const posts = await Post.find(query)
   .sort({ createdAt:-1 })
   .limit(limit)

 const nextCursor =
   posts.length ? posts[posts.length-1].createdAt : null

 res.json({
   data:posts,
   nextCursor
 })

})
