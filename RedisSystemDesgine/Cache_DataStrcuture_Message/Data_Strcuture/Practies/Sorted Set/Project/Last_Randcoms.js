import  {buildStudentQuery} from '../query/query.js'
import { RegisterGet } from '../../model/student.js';

import redisClient from "../../config/redis/redis_connect.js";


export const getai = async (req, res) => {
  try {
  const { q = "", url = "", userId = "guest" } = req.query;
    const query = buildStudentQuery(req.query);

    const limit = parseInt(req.query.limit) || 10;
    const page = parseInt(req.query.page) || 1;

    const skip = (page - 1) * limit;

    

    const users = await RegisterGet
      .find(query)
      .sort({ _id: 1 })
      .skip(skip)
      .limit(limit + 1);

    let hasMore = false;

    if (users.length > limit) {
      hasMore = true;
      users.pop();
    }



    //  Redis recommwndation with gen ai and sse 


    const userKey = `user:search:${userId}`;
const urlKey = req.originalUrl;
    const tasks = [];

if (urlKey) tasks.push(redisClient.zIncrBy("url:clicks", 1, urlKey));
if (q) tasks.push(redisClient.zIncrBy("search:ranking", 1, q));
if (req.query.name) tasks.push(redisClient.zIncrBy("search:name", 1, req.query.name));
if (req.query.email) tasks.push(redisClient.zIncrBy("search:email", 1, req.query.email));
if (req.query.age) tasks.push(redisClient.zIncrBy("search:age", 1, req.query.age));

await Promise.allSettled(tasks);




    res.status(200).json({
      page,
      limit,
      hasMore,
      data: users
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};



// import redisClient from '../../config/redis.js';


///With Socket Explain Code.jsx --------------------------------------->>


// service/analyticsService.js
import redisClient from "../../config/redis/redis_connect.js";

export const getAnalyticsData = async (limit = 5) => {
  
  
  const pipeline = redisClient.multi();

  pipeline.zRangeWithScores("search:ranking", 0, limit - 1, { REV: true });
  pipeline.zRangeWithScores("search:name", 0, limit - 1, { REV: true });
  pipeline.zRangeWithScores("search:email", 0, limit - 1, { REV: true });
  pipeline.zRangeWithScores("search:age", 0, limit - 1, { REV: true });
  pipeline.zRangeWithScores("url:clicks", 0, limit - 1, { REV: true });

  const results = await pipeline.exec();

  const format = (data = []) =>
    Array.isArray(data)
      ? data.map((item) => ({
          value: item.value,
          count: item.score,
        }))
      : [];

  return {
    topQueries: format(results?.[0]).map(i => ({ query: i.value, count: i.count })),
    topNames: format(results?.[1]).map(i => ({ name: i.value, count: i.count })),
    topEmails: format(results?.[2]).map(i => ({ email: i.value, count: i.count })),
    topAges: format(results?.[3]).map(i => ({ age: i.value, count: i.count })),
    topUrls: format(results?.[4]).map(i => ({ url: i.value, count: i.count })),
  };
};
