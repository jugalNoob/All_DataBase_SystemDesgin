import { asyncHandler } from '../../util/Try_catch.js';
import { User } from '../../models/student.js';
import argon2 from 'argon2';
import { otpStore } from './Email+opt/otpStore.js';
export const Yourpassword_Update_main = asyncHandler(async (req, res) => {

  const { email, otp, password } = req.body;

  // 1️⃣ Validate input
  if (!email || !otp || !password) {
    return res.status(400).json({
      success: false,
      message: 'OTP, email and password are required'
    });
  }

  // 2️⃣ Check OTP store
  const stored = otpStore.get(email);

  if (!stored) {
    return res.status(400).json({
      success: false,
      message: 'OTP expired or not found'
    });
  }

  // 3️⃣ Check expiry
  if (stored.expires < Date.now()) {
    otpStore.delete(email);
    return res.status(400).json({
      success: false,
      message: 'OTP expired'
    });
  }

  // 4️⃣ Verify OTP
  if (stored.otp !== Number(otp)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid OTP'
    });
  }

  // 5️⃣ Find user
  const user = await User.findOne({ email });

  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  // 6️⃣ Prevent same password reuse
  const isSamePassword = await argon2.verify(user.password, password);

  if (isSamePassword) {
    return res.status(400).json({
      success: false,
      message: "New password must be different from old password"
    });
  }

  // 7️⃣ Hash new password
  const hashedPassword = await argon2.hash(password);

  // 8️⃣ Optimistic locking (version check)
  const updatedUser = await User.findOneAndUpdate(
    { email, version: user.version }, // match current version
    {
      $set: {
        password: hashedPassword,
        lastDate: new Date()
      },
      $inc: { version: 1 }
    },
    { new: true }
  );

  if (!updatedUser) {
    return res.status(409).json({
      success: false,
      message: 'Conflict: User already updated. Try again.'
    });
  }

  

  // 9️⃣ Revoke refresh tokens
  updatedUser.refreshTokens = [];
  await updatedUser.save();

  // 🔟 Remove OTP after success
  otpStore.delete(email);

  // 1️⃣1️⃣ Clear cookies
  res.clearCookie("accessToken");
  res.clearCookie("refreshToken");

  res.status(200).json({
    success: true,
    message: 'Password updated successfully'
  });

});
