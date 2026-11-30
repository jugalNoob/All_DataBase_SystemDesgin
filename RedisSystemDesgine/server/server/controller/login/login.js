
import jwt from "jsonwebtoken";
import { student } from "../../model/student.js";

export const logins = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await student.findOne({ email });

    if (!user || password !== user.password) {
      return res.status(401).json({
        error: "Invalid email or password"
      });
    }

    // 1. Stateless JWT
    const token = jwt.sign(
      { userId: user._id.toString(), email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    // 2. Send JWT in a browser cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 1000,
      path: "/"
    });

    // 3. Stateful session stored in Redis
    req.session.userId = user._id.toString();

    req.session.save((err) => {
      if (err) {
        return res.status(500).json({
          error: "Could not save session"
        });
      }

      return res.status(200).json({
        message: "Login successful",
        user: {
          id: user._id,
          email: user.email
        }
      });
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: "Internal server error"
    });
  }
};
