import l1Cache from "lru-cache"; // or any in-memory cache
import redis from "./redisClient.js"; // your Redis client

// Initialize L1 cache
const l1 = new l1Cache({ max: 500, ttl: 60 * 1000 }); // 60 sec TTL

export async function getStudents(req, res) {

    //Permanet Cache For explain  ---->> 

    let keyP='http://localhost:8000/get?name&email&country&bloodGroup&page=1&limit=10'

    
        // Store in both caches
  await redis.set(keyP, JSON.stringify(finalData), "EX", 300); // 5 min TTL
  l1.set(keyP, finalData, { ttl: 60 * 1000 });

  console.log("✅ Parmanent Home Page Key ");



  const l1DataP = l1.get(keyP);
  if (l1DataP) {
    console.log("✅ L1 cache hit");
    return sendResponse(res, l1DataP);
  }




  // -------- L2 Cache (Redis) --------
  const redisDataP = await redis.get(cacheKey);
  if (redisDataP) {
    const parsed = JSON.parse(redisDataP);
    console.log("✅ L2 cache hit, populating L1");
    l1.set(cacheKey, parsed, { ttl: 60 * 1000 }); // populate L1 for next requests
    return sendResponse(res, parsed);
  }



  

 //////////// --------------------------------------------------------------------->>>
    /// Dynce Layer of Cache Desgine --------------------------->>>
  const cacheKey = "students:list";

  // -------- L1 Cache --------
  const l1Data = l1.get(cacheKey);
  if (l1Data) {
    console.log("✅ L1 cache hit");
    return sendResponse(res, l1Data);
  }

  // -------- L2 Cache (Redis) --------
  const redisData = await redis.get(cacheKey);
  if (redisData) {
    const parsed = JSON.parse(redisData);
    console.log("✅ L2 cache hit, populating L1");
    l1.set(cacheKey, parsed, { ttl: 60 * 1000 }); // populate L1 for next requests
    return sendResponse(res, parsed);
  }

  // -------- DB Fallback --------
  const finalData = await fetchStudentsFromDB(); // replace with your DB call

  // Store in both caches
  await redis.set(cacheKey, JSON.stringify(finalData), "EX", 300); // 5 min TTL
  l1.set(cacheKey, finalData, { ttl: 60 * 1000 });

  console.log("✅ Data fetched from DB and cached");
  return sendResponse(res, finalData);
}

// Helper function
function sendResponse(res, data) {
  return res.status(200).json({ data });
}
