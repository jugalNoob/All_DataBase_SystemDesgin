import crypto from "crypto";

async function test(req, res) {
  const clientETag = req.headers["if-none-match"];

  const object = {
    name: "jugal",
    status: true
  };

  // Create a hash of the response
  const etag = crypto
    .createHash("md5")
    .update(JSON.stringify(object))
    .digest("hex");

  // Client already has the latest version
  if (clientETag === etag) {
    return res.status(304).end();
  }

  // Send ETag with the response
  res.setHeader("ETag", etag);

  return res.status(200).json(object);
}