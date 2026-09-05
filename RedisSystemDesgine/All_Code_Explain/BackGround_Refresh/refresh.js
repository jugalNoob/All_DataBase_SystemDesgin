import { RegisterGet } from "../../Query/Model/Student.js";
import redis from "../../../Conifg/redis.connect/connect.js";


export const backgorundrefresh = async () => {

  try {

    const page = 1;
    const limit = 10;
    const skip = (page - 1) * limit;

    const cacheKey = `products:${JSON.stringify({
      page,
      limit
    })}`;

    // Check Redis
    const cached = await redis.get(cacheKey);

    if (cached) {
      return;
    }

    // Get data from MongoDB
    const products = await RegisterGet.find({})
      .limit(limit)
      .skip(skip);

    // Store in Redis
    await redis.setEx(
      cacheKey,
      100,
      JSON.stringify(products)
    );

    console.log("Background cache refreshed");

  } catch (error) {

    console.log("Background refresh error:", error);

  }
};


setInterval(() => {
  backgorundrefresh();
}, 60000);