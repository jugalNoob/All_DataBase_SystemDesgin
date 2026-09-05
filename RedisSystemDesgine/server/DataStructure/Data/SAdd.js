await redis.sAdd("xxx", "jugal");           // add

await redis.sMembers("xxx");               // get all

await redis.sIsMember("xxx", "jugal");     // check exists

await redis.sCard("xxx");                  // count

await redis.sRem("xxx", "jugal");          // remove value