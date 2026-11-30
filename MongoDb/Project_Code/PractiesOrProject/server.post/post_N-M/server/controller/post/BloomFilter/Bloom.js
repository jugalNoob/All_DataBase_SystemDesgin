import User from "../../model/Chat_Base/user_Info.js";
import userBloom from "../../config/bloom/userBloom.js";

export const createUser = async (req, res) => {
  try {

    const { name, email } = req.body;

    const user = await User.create({
      name,
      email
    });

    // Add email AFTER successful MongoDB insert
    userBloom.add(email);

    res.status(201).json({
      message: "User created",
      user
    });

  } catch (error) {

    if (error.code === 11000) {
      return res.status(400).json({
        message: "Email already exists"
      });
    }

    if (error?.writeConcernErrors?.length > 0) {

      console.error(
        "WriteConcernError:",
        error.writeConcernErrors
      );

      return res.status(500).json({
        message: "Write concern failed"
      });
    }

    console.error(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};