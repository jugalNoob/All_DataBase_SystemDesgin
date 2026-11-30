
import jwt from "jsonwebtoken";

export function verifyJWT(req, res, next) {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        error: "JWT missing"
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    req.auth = decoded;

    next();
  } catch (error) {
    return res.status(401).json({
      error: "Invalid or expired JWT"
    });
  }
}
