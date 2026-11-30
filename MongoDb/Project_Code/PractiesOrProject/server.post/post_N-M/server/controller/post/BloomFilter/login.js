import { logins } from "../../../model/login/student.js";

import userBloom from "../../config/bloom/userBloom.js";

export const login = async (req, res) => {

  try {

    const { email } = req.body;

    // Normalize email
    const normalizedEmail = email.toLowerCase().trim();

    // Bloom Filter check
    const exists = userBloom.has(normalizedEmail);

    console.log("Bloom result:", exists);

    // Definitely does not exist
    if (!exists) {

      return res.status(404).json({
        message: "User does not exist"
      });

    }

    // Possible match
    const user = await User.findOne({
      email: normalizedEmail
    });

    // Bloom filter false positive
    if (!user) {

      return res.status(404).json({
        message: "User does not exist"
      });

    }

    return res.status(200).json({
      message: "User found",
      user
    });

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      message: "Server error"
    });
  }
};


// explin  ::::::::::::::::::::: 2 

// import User from "../../model/Chat_Base/user_Info.js";
// import userBloom from "./userBloom.js";

// export const loadUserBloom = async () => {

//   const users = await User
//     .find({}, { email: 1, _id: 0 })
//     .lean();

//   for (const user of users) {

//     userBloom.add(
//       user.email.toLowerCase()
//     );

//   }

//   console.log(
//     `Bloom Filter loaded: ${users.length} users`
//   );
// };