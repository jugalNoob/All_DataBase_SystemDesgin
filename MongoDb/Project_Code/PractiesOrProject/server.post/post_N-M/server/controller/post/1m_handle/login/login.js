// import { logins } from "../../../model/login/student.js";


import userBlooms from "../Bloom/bllom.js";
export const login = async (req, res) => {

  try {

    const { email } = req.body;

    // Normalize email
    const normalizedEmail = email.toLowerCase().trim();

    // Bloom Filter check
    const exists = userBlooms.has(normalizedEmail);

    console.log("Bloom result:", exists);

    // Definitely does not exist
    if (!exists) {

      return res.status(404).json({
        message: "User does not exist"
      });

    }

 
 
 
    // // Possible match
    // const user = await User.findOne({
    //   email: normalizedEmail
    // });

    // // Bloom filter false positive
    // if (!user) {

    //   return res.status(404).json({
    //     message: "User does not exist"
    //   });

    // }

    return res.status(200).json({
      message: "User found",
   exists 
    });

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      message: "Server error"
    });
  }
};
