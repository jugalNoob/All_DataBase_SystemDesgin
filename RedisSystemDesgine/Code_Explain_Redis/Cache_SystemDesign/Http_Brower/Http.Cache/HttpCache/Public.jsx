import crypto from 'crypto';



export const Form = (req, res) => {
  try {

    console.log("🔥 API HIT");

    const obj = {
      name: 'jugal sharma',
      roll: 69,
      student: 'KV',
      sex: 'male',
      girlFriend: 'mai',
      friend: 'anku'
    };

    const etag = crypto
      .createHash('md5')
      .update(JSON.stringify(obj))
      .digest('hex');

    const formattedETag = `"${etag}"`;

    const clientETag = req.header('If-None-Match');

    console.log("Client ETag:", clientETag);
    console.log("Server ETag:", formattedETag);

    if (clientETag === formattedETag) {
      console.log("✅ ETag MATCH → 304 SENT");
      return res.status(304).end();
    }

    console.log("🚀 Sending Fresh JSON");

    res.setHeader(
      'Cache-Control',
      'public, max-age=60, stale-while-revalidate=30'
    );

    res.setHeader('ETag', formattedETag);

    return res.json(obj);

  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
};


⚡ Example Scenario
API: /products
Case 1: Using Cache-Control only

Cache-Control: public, max-age=60


For 60 seconds:

Browser does NOT hit server

Zero Node load

Zero Redis

Zero DB

After 60 seconds:

Request hits server

Case 2: Using Redis only

Every request:

Reaches Node

Node checks Redis

If hit → return

If miss → DB query

Server still handles every request.


:::::::::::: Important ::::::::::::::::::::::::::::::::::::



🧪 Now How To Test Properly
✅ Case 1 — Browser Cache HIT (max-age active)

If max-age=60 not expired:

API will NOT hit

"🔥 API HIT" will NOT print

Browser serves from memory/disk cache

👉 Open DevTools → Network → check:

Status: (from memory cache)

✅ Case 2 — ETag 304 HIT

After 60 seconds:

Browser sends:

If-None-Match: "abc123..."


Console output:

🔥 API HIT
Client ETag: "abc123"
Server ETag: "abc123"
✅ ETag MATCH → 304 SENT


Browser Network tab:

Status: 304 Not Modified


No body downloaded.

✅ Case 3 — Fresh JSON HIT

If:

First request

Or object changed

Console:

🔥 API HIT
🚀 Sending Fresh JSON


Network:

Status: 200 OK
Response body visible

🔥 Quick Visual Flow
Browser Cache valid?
   YES → No API hit

NO →
   ETag matches?
      YES → 304
      NO  → 200 + res.json()

🧠 Pro Tip (Very Important)

If you want to disable browser memory cache to test:

In DevTools:

Network → Disable cache (checkbox)


Now every request hits server.

🚀 Production Level Logging Trick

Add this:

res.on("finish", () => {
  console.log("Final Status Code:", res.statusCode);
});


Now you always know:

200 → Fresh JSON

304 → ETag match

No log → Browser memory cache

🎯 Final Answer

To know what happened:

Scenario	Console	Network
Browser cache	No API log	memory/disk cache
ETag match	304 log	304
Fresh response	Sending Fresh JSON	200

You’re now thinking like backend performance engineer 🔥

Next level?