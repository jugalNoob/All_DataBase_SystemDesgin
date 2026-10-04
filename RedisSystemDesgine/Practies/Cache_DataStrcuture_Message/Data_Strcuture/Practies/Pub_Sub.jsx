
async function test(params) {

    let obj={name:'jugal'}

let users=await redisPub.publish("xxx", JSON.stringify(obj));
console.log(users)
// await redisClient.subscribe("xxx", (message) => {
//     console.log(message);
// });

}

test()


setTimeout(() => {
    test();
}, 1000);


async function main() {
    await redisSub.subscribe("xxx", (message , CHANNELS) => {
        console.log("Received:", JSON.parse(message ,CHANNELS));
    });

    console.log("Subscriber Ready");
}

main()

