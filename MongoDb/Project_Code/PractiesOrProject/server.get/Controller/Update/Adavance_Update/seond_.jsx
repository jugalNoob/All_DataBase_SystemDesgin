

 const user = await User.findOneAndUpdate(
  { email },
  {
    $inc: {
      "updateUser.0.failedAttempts": 1
    }
  },
  {
    new: true
  }
);

:::::::::::::::::::::::::::::::::::::::::

console.log(user)

const attempts = user.updateUser[0].failedAttempts;

if (attempts >= 3) {
  await User.updateOne(
    { email },
    {
      $set: {
        "updateUser.0.blockedUntil": new Date(
          Date.now() + 24 * 60 * 60 * 1000
        ),
        "updateUser.0.failedAttempts": 0
      }
    }
  );

  return res.status(403).json({
    message: "Blocked for 24 hours"
  });
}




// import redis from "../../config/redisClient.js";
// import argon2 from "argon2";
import { User } from "../../../model/Version.Student.js";
// import { asyncHandler } from "../../util/Try_catch.js";




export const advance_update = async (req, res) => {

  
  const { email, password } = req.body;


  try {
    
  // 1️⃣ Validate input
  if (!email  || !password) {
    return res.status(400).json({
      success: false,
      message: "OTP, email, and password are required",
    });
  }

  const user = await User.findOne({ email });
if (!user) throw new Error("User not found");

   // set new password
user.lastDate = new Date();          // update last login / last update

try {
  await user.save();  // ✅ will fail if __v changed by someone else
} catch (err) {
  if (err.name === "VersionError") {
    throw new Error("Conflict detected, please retry");
  }
  throw err;
}




  // 4️⃣ Update user with optimistic concurrency
const updatedUser = await User.updateOne(
  { email, __v: user.__v },
  {
    $set: {
      password,
      lastUpdateDate: new Date(),
      "updateUser.0.status": "ACTIVE",
      "updateUser.0.process": "COMPLETED"
    },

    $inc: {
      "updateUser.0.updateCount": 1,
      __v: 1
    }
  },
  {
    new: true
  }
);



console.log(updatedUser.modifiedCount)
console.log(updatedUser)


/// No Update Information ----------------------------->>>>




    // ---------------------------->>>


// if (!updatedUser) throw new Error("Conflict detected, please retry");


// if (!updatedUser) {
//   throw new Error("Conflict detected or user not found");
// }

//   if (!updatedUser) {
//     return res.status(409).json({
//       success: false,
//       message:
//         "Password update failed. Version mismatch or user not found. Retry.",
//     });
//   }


// console.log(updatedUser)


  res.status(200).json({
    success: true,
    message: "Password updated successfully",
    user: { email: updatedUser.email, version: updatedUser.version },
  });


  } catch (error) {

    

    console.log(error.message)


    const user = await User.findOne({ email });

if (!user) throw new Error("User not found");

    // error.message === "User not found"
   if (error.message === "User not found") {

    const latestUser = await User.updateOne(
    { email },
    {
        $inc: {
            "updateUser.0.failedAttempts": 1
        }
    }
);


   console.log(latestUser)


  if (latestUser.failedAttempts >= 3) {

        await User.updateOne(
            { email },
            {
                $set: {
                    blockedUntil: new Date(
                        Date.now() + 24 * 60 * 60 * 1000
                    ),
                    failedAttempts: 0
                }
            }
        );

        return res.status(403).json({
            success: false,
            message: "Account blocked for 24 hours"
        });
    }

    return res.status(409).json({
        success: false,
        message: "Document already updated."
    });

}


    //  return res.status(500).json({
    //     success: false,
    //     message: error.message
    // });


    
  }

}
