import redisClient from "../../../config/redis.connect/connect.js";


import redisClient from "../../../config/redis.connect/connect.js";
import Student from "../../../models/Student.js";


export async function getAndCreate() {

  while (true) {

    try {

      const data =
        await redisClient.rpop("redisThrough");


      if (!data) {

        await new Promise(
          resolve => setTimeout(resolve, 1000)
        );

        continue;
      }


      const user =
        JSON.parse(data);


      await Student.create({

        name: user.name,

        email: user.email

      });


      console.log(
        "Saved to MongoDB:",
        user
      );


    } catch (error) {

      console.error(
        "Worker error:",
        error
      );

    }

  }

}