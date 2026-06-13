
// import redisClient from '../../config/redis.js';


///With Socket Explain Code.jsx --------------------------------------->>


// service/analyticsService.js
import redisClient from "../../config/redisConnted/redis.js";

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


/// withOut SocketCode explain ------------------------------>>>>>>>>
// export const getAnalytics = async (req, res) => {
//   try {
//     const limit = Number(req.query.limit) || 5;

//     const pipeline = redisClient.multi();

//     pipeline.zRangeWithScores("search:ranking", 0, limit - 1, { REV: true });
//     pipeline.zRangeWithScores("search:name", 0, limit - 1, { REV: true });
//     pipeline.zRangeWithScores("search:email", 0, limit - 1, { REV: true });
//     pipeline.zRangeWithScores("search:age", 0, limit - 1, { REV: true });
//     pipeline.zRangeWithScores("url:clicks", 0, limit - 1, { REV: true });

//     const results = await pipeline.exec();


//     console.log(results)

//     const format = (data = []) => {
//       if (!Array.isArray(data)) return [];
//       return data.map(item => ({
//         value: item.value,
//         count: item.score
//       }));
//     };

//     res.json({
//       topQueries: format(results?.[0]).map(i => ({ query: i.value, count: i.count })),
//       topNames: format(results?.[1]).map(i => ({ name: i.value, count: i.count })),
//       topEmails: format(results?.[2]).map(i => ({ email: i.value, count: i.count })),
//       topAges: format(results?.[3]).map(i => ({ age: i.value, count: i.count })),
//       topUrls: format(results?.[4]).map(i => ({ url: i.value, count: i.count })),
//     });

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: err.message });
//   }
// };
