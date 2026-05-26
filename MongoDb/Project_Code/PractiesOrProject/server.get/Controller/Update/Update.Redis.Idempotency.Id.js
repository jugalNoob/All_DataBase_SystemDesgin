export const Yourpassword_Update_main = asyncHandler(async (req, res) => {

  const { email, otp, password } = req.body;

  // 1️⃣ Validate input
  if (!email || !otp || !password) {
    return res.status(400).json({
      success: false,
      message: 'OTP, email and password are required'
    });
  }

  // 2️⃣ Verify OTP
  const storedOtp = otpStore[email];

  if (!storedOtp || storedOtp !== otp) {
    return res.status(400).json({
      success: false,
      message: 'Invalid or expired OTP'
    });
  }

  // 3️⃣ Hash password
  const hashedPassword = await argon2.hash(password);

  // 4️⃣ Update password
  const updatedUser = await User.findOneAndUpdate(
    { email },
    { password: hashedPassword },
    { new: true }
  );

  if (!updatedUser) {
    return res.status(400).json({
      success: false,
      message: 'User not found'
    });
  }

  // 5️⃣ Revoke refresh tokens
  updatedUser.refreshTokens = [];
  await updatedUser.save();

  // 6️⃣ Clear cookies
  res.clearCookie("accessToken");
  res.clearCookie("refreshToken");

  // 7️⃣ Remove OTP after success
  delete otpStore[email];

  res.status(200).json({
    success: true,
    message: 'Password updated successfully'
  });

});
