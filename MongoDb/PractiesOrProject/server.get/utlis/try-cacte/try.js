// export function asyncHandler(fn) {
//   return async function (req, res, next) {
//     try {
//       const result = await fn(req, res, next)
//       return result
//     } catch (error) {
//       console.log(error)
//       return res.status(500).json({ error: error})
//     }
//   }
// }


export function asyncHandler(fn) {
  return async function (req, res, next) {
    try {
      return await fn(req, res, next);
    } catch (error) {
      console.error(error.message);

      // Default values
      let statusCode = 500;
      let message = "Something went wrong";

      // 🔹 Validation errors
      if (error.name === "ValidationError") {
        statusCode = 400;
        message = error.message;
      }

      // 🔹 Mongo duplicate key
      if (error.code === 11000) {
        statusCode = 409;
        message = "Duplicate value already exists";
      }

      // 🔹 Unauthorized
      if (error.name === "UnauthorizedError") {
        statusCode = 401;
        message = "Unauthorized access";
      }

      // 🔹 Custom status code
      if (error.statusCode) {
        statusCode = error.statusCode;
        message = error.message;
      }

      return res.status(statusCode).json({
        success: false,
        message
      });
    }
  };

}



// 🧠 What errors this handles



| Error Type    | Status  | Message        |
| ------------- | ------- | -------------- |
| Validation    | 400     | Client mistake |
| Duplicate key | 409     | Already exists |
| Auth          | 401     | Unauthorized   |
| Custom errors | dynamic | Controlled     |
| Unknown       | 500     | Safe default   |



⚠️ Important production note (honest advice)

This works, but best practice is still:

asyncHandler → next(error) → globalErrorHandler


Why?

One place for all errors

Easier logging

Cleaner code

But since you explicitly asked to handle multi-errors here, the above is a safe and clean solution.

🎤 Interview-ready explanation

If asked, say:

“We normalize common operational errors inside our async handler to ensure consistent API responses and avoid leaking internal error details.”

Solid answer 👍

✅ Final Result

✔ Multiple error types
✔ Simple logic
✔ No stack trace leaks
✔ Works without extra middleware