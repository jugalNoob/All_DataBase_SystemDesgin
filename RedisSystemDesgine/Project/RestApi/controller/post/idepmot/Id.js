import redisClient from "../../../config/redis.connect/connect.js";

const sleep = (ms) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};


export const postusers = async (req, res) => {

  try {

    // --------------------------------
    // 1. Get request data
    // --------------------------------

    const { name, email } = req.body;

    const idempotencyKey =
      req.headers["idempotency-key"];


    // --------------------------------
    // 2. Check idempotency key
    // --------------------------------

    if (!idempotencyKey) {

      return res.status(400).json({
        message: "Idempotency-Key is required"
      });

    }


    // --------------------------------
    // 3. Create Redis key
    // --------------------------------

    const key =
      `Idempotency:${idempotencyKey}`;


    console.log("IDEMPOTENCY KEY:", key);


    // --------------------------------
    // 4. Try to acquire lock
    // --------------------------------

    const result = await redisClient.set(
      key,
      "PROCESSING",
      "EX",
      30,
      "NX"
    );


    console.log("SET RESULT:", result);


    // ==========================================
    // 5. KEY ALREADY EXISTS
    // ==========================================

    if (!result) {

      console.log("KEY ALREADY EXISTS");


      const value =
        await redisClient.get(key);


      console.log("REDIS VALUE:", value);


      // --------------------------------
      // Request still processing
      // --------------------------------

      if (value === "PROCESSING") {

        return res.status(409).json({
          message: "Request is already being processed"
        });

      }


      // --------------------------------
      // Request already completed
      // --------------------------------

      if (value) {

        const data =
          JSON.parse(value);


        return res
          .status(data.httpStatus)
          .json(data.response);

      }


      // --------------------------------
      // Key disappeared
      // --------------------------------

      return res.status(409).json({
        message: "Please retry the request"
      });

    }


    // ==========================================
    // 6. FIRST REQUEST
    // ==========================================

    console.log("FIRST REQUEST");

    console.log("PROCESSING USER...");


    // --------------------------------
    // Simulate DB processing
    // --------------------------------

    await sleep(10000);


    // --------------------------------
    // Create user
    // --------------------------------

    const user = {
      name,
      email
    };


    console.log("USER CREATED:", user);


    // --------------------------------
    // API response
    // --------------------------------

    const response = {

      message: "User created successfully",

      user

    };


    // ==========================================
    // 7. Store completed response
    // ==========================================

    await redisClient.set(

      key,

      JSON.stringify({

        status: "complete",

        httpStatus: 201,

        response: response

      }),

      "EX",

      86400

    );


    console.log(
      "RESPONSE STORED IN REDIS"
    );


    // ==========================================
    // 8. Send response
    // ==========================================

    return res
      .status(201)
      .json(response);


  } catch (error) {

    console.error(error);


    return res.status(500).json({

      message: "Internal server error"

    });

  }

};