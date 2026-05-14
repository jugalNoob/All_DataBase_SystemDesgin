import { user } from '../../model/order_Schema/user.js';
import { redisClient } from '../../config/redis.js';
import { bloom } from '../bloomFliter/bloom.js';


// import { asyncHandler } from '../../util/Try_catch.js';
// import formThrottle from '../../util/Throttling/formThrottle.js';
export const user_form = asyncHandler(async (req, res) => {
  const { email, name, price, age, birthDate, bloodGroup, hobbies, country, bio, gender } = req.body;

  if (!email || !name) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  // ✅ CHECK BEFORE DB
  if (bloom.mightContain(email)) {
    console.log("⚠️ Possible duplicate");

    // optional: double check DB (because bloom has false positives)
    const existing = await Register.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: "User already exists" });
    }
  }

  const newUser = {
    ...req.body,
    shortId: shortid.generate(),
    createdAt: Date.now(),
  };

  await Register.create(newUser);

  // ✅ ADD AFTER SUCCESS
  
  // ✅ ADD AFTER SUCCESS
 // add both
bloom.add(`email:${email}`);
bloom.add(`user:${newUser._id}`);



  return res.status(200).json({
    success: true,
    message: "User created",
  });
});



//     Single Object → Write-through ✅
// Search API → Cache-aside + TTL ✅
// Heavy scale → Add invalidation + locks

// 🚀 Interview-Level Answer

// If interviewer asks:

// 👉 “What caching strategy are you using?”

// You say:

// For single-entity APIs, I use a write-through style approach where after writing to DB, I immediately update Redis.

// For read-heavy APIs, I use cache-aside.

// For search APIs, I avoid write-through and rely on TTL-based caching due to high ke