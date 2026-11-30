import { logins } from "../../../model/login/student.js";
import userBlooms from "./Bloom/bllom.js";

export const userid = async (req, res) => {
  try {
    const { name, email } = req.body;

    console.log("========== POST REQUEST ==========");
    console.log("NAME:", name);
    console.log("EMAIL:", email);
    console.log("==================================");

    const sign = await logins.create({
      name,
      email,
    });

    // Add email AFTER successful MongoDB insert
    userBlooms.add(email);

    return res.status(201).json(sign);

  } catch (error) {
    console.error("POST /post error:", error);

    return res.status(500).json({
      message: "Internal server error",
      error: error.message
    });
  }
};