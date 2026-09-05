
async function test() {
  try {

    let key="mains"
    let object={name:'jugal' , gender:'male' , age:30} 

    let arr1=await redisClient.hSet(key , object)
    console.log(arr1)

    let arr2=await redisClient.hGet(key , 'name')
    console.log(arr2)

    let arr3=await redisClient.hGetAll(key )
    console.log(arr3)

    let arr4=await redisClient.hLen(key)
    console.log(arr4)

    let arr5=await redisClient.hExists(key , 'names') //if yes of 1 if not so 0
    console.log(arr5)

 let arr6=await redisClient.hDel(key,'name')
    console.log(arr6)

       let arr7=await redisClient.hGetAll(key)
    console.log(arr7)

  } catch (err) {
    console.log(err);
  }
}

test();
