import redis from '../../../config/redis.connect/connect.js';
import l1Cache from "../../../config/node.cache/node.cache.js";

export const getCache = async (key) => {

    // L1
    const l1 = l1Cache.get(key);

    if (l1) {
        console.log("L1 cache hit");
        return l1;
    }

    // L2
    const redisData = await redis.get(key);

    if (redisData) {

        console.log("L2 Redis cache hit");

        const parsed = JSON.parse(redisData);

        // L2 → L1
        l1Cache.set(key, parsed);

        return parsed;
    }

    console.log("Cache miss");

    return null;
};


export const setCache = async (key, ttl, value) => {

    // L2 Redis
    await redis.setex(
        key,
        ttl,
        JSON.stringify(value)
    );

    // L1 Memory
    l1Cache.set(key, value);
};