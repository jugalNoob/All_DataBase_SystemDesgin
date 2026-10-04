import { buildStudentQuery } from './Guery/quary.js';
import {RegisterGet} from '../../model/student.js'

import redisClient from '../../config/redisConnted/redis.js'


export const getUser = async (req, res) => {
  try {
    const { q = "", url = "", userId = "guest" } = req.query;

    const query = buildStudentQuery(req.query);

    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Number(req.query.limit) || 10, 50);
    const skip = (page - 1) * limit;

    const users = await RegisterGet.find(query)
      .sort({ _id: 1 })
      .skip(skip)
      .limit(limit + 1)
      .lean();

    let hasMore = false;
    if (users.length > limit) {
      hasMore = true;
      users.pop();
    }

    const userKey = `user:search:${userId}`;
const urlKey = req.originalUrl;
    const tasks = [];

if (urlKey) tasks.push(redisClient.zIncrBy("url:clicks", 1, urlKey));
if (q) tasks.push(redisClient.zIncrBy("search:ranking", 1, q));
if (req.query.name) tasks.push(redisClient.zIncrBy("search:name", 1, req.query.name));
if (req.query.email) tasks.push(redisClient.zIncrBy("search:email", 1, req.query.email));
if (req.query.age) tasks.push(redisClient.zIncrBy("search:age", 1, req.query.age));

await Promise.allSettled(tasks);



    res.json({
      page,
      limit,
      hasMore,
      data: users
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
