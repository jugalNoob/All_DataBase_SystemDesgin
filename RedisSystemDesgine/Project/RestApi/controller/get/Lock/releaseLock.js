export const releaseLock = async (lockKey) => {
    await redis.del(lockKey);
};