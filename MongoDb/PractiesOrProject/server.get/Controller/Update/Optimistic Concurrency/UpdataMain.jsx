import asyncHandler from "express-async-handler";
import bcrypt from "bcryptjs";
import User from "../models/User.js"; // your Mongoose User model

import asyncHandler from "express-async-handler";
import bcrypt from "bcryptjs";
import User from "../models/User.js"; // Mongoose User model


  // 4️⃣ Atomic update using optimistic concurrency
export const Yourpassword_Update_main = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // 1️⃣ Validate input
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required",
    });
  }

  // 2️⃣ Hash the new password
  const hashedPassword = await bcrypt.hash(password, 10);

  // 3️⃣ Get current version of user
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(404).json({ success: false, message: "User not found" });
  }
  const currentVersion = user.version || 0; // default 0 if version undefined

  // 4️⃣ Atomic update using optimistic concurrency
  const updatedUser = await User.findOneAndUpdate(
    { email, version: currentVersion },            // only update if version matches
    { $set: { password: hashedPassword, lastDate: new Date() }, $inc: { version: 1 } }, // update fields and increment version
    { new: true }                                  // return the updated document
  );

  // 5️⃣ Handle conflict
  if (!updatedUser) {
    return res.status(409).json({
      success: false,
      message: "Password update failed. Version mismatch or user not found. Retry.",
    });
  }

  // 6️⃣ Respond
  res.status(200).json({
    success: true,
    message: "Password updated successfully",
    user: { email: updatedUser.email, version: updatedUser.version },
  });
});
