// import { asyncHandler } from '../../util/Try_catch.js';
// import { User } from '../../model/student_logine.js';
// import argon2 from 'argon2';
// import { otpStore } from './Email+OTP/otpStore.js';
// import { Idempotency } from  '../../model/Idempotency.js'

// export const Yourpassword_Update_main = asyncHandler(async (req, res) => {
//   const { email, otp, password } = req.body;

//   // IdempotencyKey 
//   const idempotencyKey = req.idempotencyKey;
//   console.log(idempotencyKey)

//   // validate input ------------------>>

//   if (!email || !otp || !password) {
//     return res.status(400).json({ message: "OTP, email, password required" });
//   }


//   // check OPT  ------------------------>>
//   const stored = otpStore.get(email);
//   if (!stored || stored.expires < Date.now()) {
//     otpStore.delete(email);
//     return res.status(400).json({ message: "OTP expired" });
//   }

//   if (stored.otp !== Number(otp)) {
//     return res.status(400).json({ message: "Invalid OTP" });
//   }



// // -------->>  5️⃣ Check user exists

//   const user = await User.findOne({ email });
//   if (!user) {
//     return res.status(404).json({ message: "User not found" });
//   }


// // ---- >Check same Passowrd  ---------------->>

// // 5️⃣ Check if password is same

// const isSamePassword = await argon2.verify(user.password, password);

// if (isSamePassword) {
//   return res.status(400).json({
//     success: false,
//     message: "New password must be different from old password"
//   });
// }


//   user.password = await argon2.hash(password);
//   await user.save();

//   otpStore.delete(email);

//   const responseData = {
//     success: true,
//     message: "Password updated successfully"
//   };

//  const ui= await Idempotency.create({
//     key: idempotencyKey,
//     status: 200,
//     response: responseData
//   });
//   console.log(ui)

//   res.status(200).json(responseData);
// });

