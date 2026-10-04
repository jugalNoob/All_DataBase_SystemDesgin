| Push    | Pop    | Behavior | Data Structure |
| ------- | ------ | -------- | -------------- |
| `LPUSH` | `RPOP` | FIFO     | Queue          |
| `RPUSH` | `LPOP` | FIFO     | Queue          |
| `LPUSH` | `LPOP` | LIFO     | Stack          |
| `RPUSH` | `RPOP` | LIFO     | Stack          |


await redisClient.lPush("xxx", "A", "B", "C", "D");

console.log(await redisClient.lRange("xxx", 0, -1));
// ["D", "C", "B", "A"]

let pops = await redisClient.rPopCount("xxx", 2);

console.log(pops);
// ["A", "B"]

console.log(await redisClient.lRange("xxx", 0, -1));
// ["D", "C"]



async function test() {
  try {

    let key="ma"
    let object={name:'jugal' , gender:'male' , age:30} 


    let ui=await redisClient.lPush(key ,JSON.stringify(object))
    console.log(ui)


        let u=await redisClient.lRange(key ,0,-1)
    console.log(u)

    
        let l=await redisClient.lLen(key )
    console.log(l)

           let p=await redisClient.rPop(key)
    console.log(JSON.parse(p))



  } catch (err) {
    console.log(err);
  }
}

test();