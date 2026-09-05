import { getCache, setCache } from 
'../Get.Method/AdavanceGetMethod/Cache.Layer/Layer.js';
import redis from "../../../Conifg/redis.connect/connect.js";
import buildStudentQuery from '../Quary.Separate/Search.Quary.js';
import { RegisterGet } from "../../Query/Model/Student.js";
import {sendResponse} from './AdavanceGetMethod/Zip.Etag/Zip.js'
import {cacheTTL} from './AdavanceGetMethod/Cache.Layer/Jitter/jitter.js'
import { checkETag } from './AdavanceGetMethod/Zip.Etag/Etag.js';




const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));


export const get_api = async (req, res) => {
  try {

    const query = buildStudentQuery(req.query);

    const page = Number(req.query.page) || 1;
    const limit = Math.min(Number(req.query.limit) || 10, 50);
    const skip = (page - 1) * limit;

    const cacheKey = `products:${JSON.stringify({
      query,
      page,
      limit
    })}`;

    const lockKey = `lock:${cacheKey}`;

    // 1. Check cache
    const cached = await getCache(cacheKey);

if (cached) {

  if (req.headers["if-none-match"] === cached.etag) {
    return res.status(304).end();
  }

  res.setHeader("ETag", cached.etag);

  return res.json(cached.response);
}



    // 2. Try to acquire lock
    const lock = await redis.set(
      lockKey,
      "1",
      "NX",
      "EX",
      10
    );

    // 3. We got the lock
    if (lock) {
      try {

        const products = await RegisterGet.find(query)
          .limit(limit + 1)
          .skip(skip);

        let hasMore = false;

        if (products.length > limit) {
          hasMore = true;
          products.pop();
        }

    const response = {
  products,
  page,
  limit,
  hasMore
};

const etag = checkETag(req, res, response);

const cacheData = {
  response,
  etag
};

const ttl = cacheTTL(60);

await setCache(cacheKey, cacheData, ttl);

return res.json(response);


      } finally {

        // Release lock
        await redis.del(lockKey);

      }
    }

    // 4. Another request is loading MongoDB
    await sleep(100);

    const cachedAgain = await getCache(cacheKey);

    if (cachedAgain) {
      return res.json(cachedAgain);
    }

    return res.status(503).json({
      message: "Cache is being refreshed"
    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      message: "Server error"
    });

  } finally {

    console.log("jugal sharma");

  }
};
