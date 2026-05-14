import zlib from "node:zlib";
import { RegisterGet } from "../model/student.js";

export const ApigetQuearyAdavanceRedis = async (req, res) => {
  try {
    const search = await RegisterGet.find();

    const jsonData = JSON.stringify(search);

    // Check if client supports gzip
    const acceptEncoding = req.headers["accept-encoding"] || "";

    if (acceptEncoding.includes("gzip")) {
      
      // Compress data
      zlib.gzip(jsonData, (err, compressedData) => {
        if (err) {
          return res.status(500).json({ error: "Compression failed" });
        }

        res.setHeader("Content-Encoding", "gzip");
        res.setHeader("Content-Type", "application/json");

        res.status(200).send(compressedData);
      });

    } else {
      // If client does not support gzip
      res.status(200).json(search);
    }

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
