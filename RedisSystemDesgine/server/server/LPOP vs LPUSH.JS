LRANGE → read, DON'T remove

LPOP   → read + REMOVE

LPOP("q", 3) → read up to 3 + REMOVE them


LPOP
 ↓
message removed from Redis
 ↓
❌ Node.js crashes
 ↓
message is LOST

This is why LPOP by itself is not a reliable queue if losing messages is unacceptable.


const test=async()=>{
  const obj = {
    name: "jugal",
    age: 45,
    roll: 20
  };
  let io=await redisClient.lPush('q' ,JSON.stringify(obj) )

  console.log(io)


}

// test()


const main=async()=>{

  let send=await redisClient.lRange('q' ,0,-1)
  console.log(send)

  // let pop=await redisClient.lPop('q')
  // console.log(JSON.parse(pop))

  console.log('send to client ')
console.log('send to email')


  // let counts=await redisClient.lPopCount('q')
  // console.log(JSON.parse(counts))
}
main()
