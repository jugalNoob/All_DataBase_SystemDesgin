async function test() {
  try {
    let arr1 = "jugalshram"; // this is all ready exsite menaing 0 
        let arr5 = "jugalshram"; // this is all ready exsite menaing 0 
    
    let arr2='jugalsharma'
     let arr3='jugalshar'
    let arr4='jugalsh'


let ui = await redisClient.sAdd("name", arr1);
 let ui2 = await redisClient.sAdd("ame", arr2);
 let ui3 = await redisClient.sAdd("nme", arr3);
 let ui4 = await redisClient.sAdd("nm", arr4);
      let ui5 = await redisClient.sAdd("n", arr5);
    console.log(ui, ui2 , ui3 , ui4 ,ui5);


    let get1=await redisClient.SMEMBERS("name")


    console.log(get1)


  } catch (err) {
    console.log(err);
  }
}

test();


// async function dels(){
// await redisClient.del("name", "ame", "n", "nme", "nm");
// }

// dels()