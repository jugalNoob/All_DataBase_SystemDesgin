import { RegisterGet } from "../model/student.js";
import crypto from "crypto";

export const ApigetQuearyAdavanceRedis = async (req, res) => {
  try {

    // 1️⃣ Get data from DB
    const students = await RegisterGet.find();

    // 2️⃣ Convert to string
    const responseBody = JSON.stringify(students);

    // 3️⃣ Generate Strong ETag (hash)
    const etag = crypto
      .createHash("sha1")
      .update(responseBody)
      .digest("hex");

    // 4️⃣ Check if client already has same version
    const clientEtag = req.headers["if-none-match"];

    if (clientEtag === etag) {
      return res.status(304).end(); // Not Modified
    }

    // 5️⃣ Send new ETag
    res.setHeader("ETag", etag);
    res.setHeader("Cache-Control", "public, max-age=60");

    return res.status(200).json(students);

  } catch (error) {
    return res.status(500).json({ error: "Server error" });
  }
};
