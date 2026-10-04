import  redisClient  from '../../../config/redis.connect/connect.js'

export const acquireLock = async (key) => {

    const lockKey = `lock:${key}`;


    const result = await redisClient.set(
    lockKey,
    "1",
    "NX",
    "EX",
    10
);

    return {
        acquired: result === "OK",
        lockKey
    };
};

export const releaseLock = async (lockKey) => {
    await redis.del(lockKey);
};