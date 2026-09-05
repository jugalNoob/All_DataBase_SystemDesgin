| Command       | Description                                    |
| ------------- | ---------------------------------------------- |
| `SADD`        | Add one or more members                        |
| `SMEMBERS`    | Get all members                                |
| `SISMEMBER`   | Check whether a member exists                  |
| `SCARD`       | Count members                                  |
| `SREM`        | Remove one or more members                     |
| `SPOP`        | Remove and return a random member              |
| `SRANDMEMBER` | Return a random member without removing it     |
| `SMOVE`       | Move a member from one set to another          |
| `SDIFF`       | Members in the first set but not in the others |
| `SINTER`      | Common members across sets                     |
| `SUNION`      | All unique members from multiple sets          |
| `SSCAN`       | Iterate through a large set incrementally      |





 async function test(){


  let str='jugalsharma'

  redisClient.sAdd('jugal', str) // add users 

  console.log(await redisClient.sMembers('jugal')) /// get users with name 

    console.log(await redisClient.sIsMember( 'jugal', 'jugalsharma')) ///get check exist users Users

      console.log(await redisClient.SCARD( 'jugal', 'jugalsharma'))  //use number

      
      console.log(await redisClient.SCARD( 'jugal', 'jugalsharma')) // use number 
console.log(await redisClient.SRANDMEMBER('jugal'))

console.log(await redisClient.sRem('jugal' ,'jugalsharma'))
  console.log(await redisClient.sMembers('jugal'))

}

test()