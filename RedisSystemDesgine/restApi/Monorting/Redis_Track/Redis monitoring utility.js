import redis from "../../../Conifg/redis.connect/connect.js";

export const getRedisStats = async () => {
  try {

    // Total number of keys
    const keyCount = await redis.dbsize();

    // Redis memory information
    const memory = await redis.info("memory");

    // Redis server information
    const server = await redis.info("server");

    // Extract useful memory values
    const usedMemory = memory.match(/used_memory:(\d+)/)?.[1];
    const peakMemory = memory.match(/used_memory_peak:(\d+)/)?.[1];

    return {
      keys: keyCount,

      memory: {
        usedBytes: Number(usedMemory || 0),
        usedMB: Number(usedMemory || 0) / 1024 / 1024,

        peakBytes: Number(peakMemory || 0),
        peakMB: Number(peakMemory || 0) / 1024 / 1024,
      },

      server
    };

  } catch (error) {

    console.error("Redis stats error:", error);

    throw error;
  }
};