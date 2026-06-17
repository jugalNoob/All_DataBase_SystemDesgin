
import redis from "../../config/redisClient.js";
import argon2 from "argon2";
import { User } from "../../model/student_logine.js";
import { asyncHandler } from "../../util/Try_catch.js";




export const user_update = async (req, res) => {

  
  const { email, password } = req.body;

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
const updatedUser = await User.findOneAndUpdate(
  { email, __v: user.__v },  // check current version


  { 
    $set: { password:password,   lastUpdateDate: new Date() }, 
    $inc: { __v: 1 }          // increment version
  },


  { new: true },
);

if (!updatedUser) throw new Error("Conflict detected, please retry");


if (!updatedUser) {
  throw new Error("Conflict detected or user not found");
}

  if (!updatedUser) {
    return res.status(409).json({
      success: false,
      message:
        "Password update failed. Version mismatch or user not found. Retry.",
    });
  }



  res.status(200).json({
    success: true,
    message: "Password updated successfully",
    user: { email: updatedUser.email, version: updatedUser.version },
  });
}
