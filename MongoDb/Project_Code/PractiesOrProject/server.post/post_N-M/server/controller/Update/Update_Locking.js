import { User } from "../../server/schema/student.js";
// import redis from '../redis'

let updatedUser;

export const advance_update = async (req, res) => {
  const { email, password } = req.body;

  // Validate input
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required",
    });
  }

  try {
    // Find user
    const user = await User.findOne({ email });
console.log(user)
   
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Check if account is blocked
    if (
      user.usersupdate.blockedUntil &&
      user.usersupdate.blockedUntil > new Date()
    ) {
     
      /// send t redis queue ::::::::::::::::::::: 
  // await redis.lPush(
  //   "blockuser",
  //   JSON.stringify({
  //     email: user.email,
  //     type: "BLOCKED",
  //     message: "User is blocked. Try again later.",
  //     time: new Date().toISOString(),
  //   })
  // );
      return res.status(403).json({
        success: false,
        message: "User is blocked. Try again later.",
      });
    }

    // Optimistic concurrency update
    updatedUser = await User.findOneAndUpdate(
      {
        email,
        __v: user.__v,
      },
      {
        $set: {
          password, // Hash before saving in production
          lastUpdateDate: new Date(),
          "usersupdate.status": "ACTIVE",
          "usersupdate.process": "COMPLETED",
        },
        $inc: {
          "usersupdate.updateCount": 1,
          __v: 1,
        },
      },
      {
        new: true,
      }
    );

    // Conflict check
    if (!updatedUser) {
      return res.status(409).json({
        success: false,
        message:
          "Conflict detected. Data was modified by another request. Please retry.",
      });
    }

    // console.log(updatedUser.usersupdate);

    console.log(updatedUser)

    // Block account after 3 updates
    if (updatedUser.usersupdate.updateCount >= 3) {
      await User.updateOne(
        { _id: updatedUser._id },
        {
          $set: {
            "usersupdate.blockedUntil": new Date(
              Date.now() + 24 * 60 * 60 * 1000 // 24 hours
            ),
          },
        }
      );

      return res.status(403).json({
        success: false,
        message: "Account blocked for 24 hours.",
      });
    }


    console.log(updatedUser._id)


    return res.status(200).json({
      success: true,
      message: "Password updated successfully",
      user: {
        email: updatedUser.email,
        version: updatedUser.__v,
        updateCount: updatedUser.usersupdate.updateCount,
      },
    });
  } catch (error) {

        console.log(updatedUser._id , 'jugalsharma')
    console.error("Update Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};