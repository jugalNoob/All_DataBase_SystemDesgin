app.post('/home' , (req,res)=>{

let {name,email}=req.body
const users=await student.create({name,email})
console.log(users)

await Promise.all([
  redis.del(cacheKey),
  l1Cache.delete(cacheKey)
]);

})


return res.status(200).set("ETag", etag).json({
  success: true,
  message: "Form submitted successfully",
  shortId,
  etag
});


