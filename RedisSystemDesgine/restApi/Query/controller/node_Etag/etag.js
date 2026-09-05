
import crypto from "crypto";


export const generateETag = (data) => {

  const hash = crypto
    .createHash("sha1")
    .update(JSON.stringify(data))
    .digest("hex");

  return `"${hash}"`;
};


export const checkETag = (req, res, data) => {

  const etag = generateETag(data);

  const clientETag = req.header("If-None-Match");

  // Client already has the same data
  if (clientETag === etag) {
    res.status(304).end();
    return true;
  }

  // Send new ETag
  res.setHeader("ETag", etag);

  return false;
};

