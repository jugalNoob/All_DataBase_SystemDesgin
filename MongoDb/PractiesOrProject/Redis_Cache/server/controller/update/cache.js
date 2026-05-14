🔥 When to Use DEL (IMPORTANT)
✅ In UPDATE API
export const updateUser = async (req, res) => {
  try {
    const userId = req.params.id;

    const updatedUser = await user.findByIdAndUpdate(
      userId,
      req.body,
      { new: true }
    );

    // ❗ Invalidate cache
    try {
      await redisClient.del(`user:${userId}`);
      await redisClient.del(`user:email:${updatedUser.email}`);
    } catch (err) {
      console.error("Redis DEL error:", err.message);
    }

    res.json(updatedUser);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

🔥 Mental Model (Lock This In)
CREATE → SET cache
READ   → GET cache → DB fallback
UPDATE → DEL cache
DELETE → DEL cache

⚠️ Why Your Current Logic Is Dangerous

If you keep:

SET → DEL


👉 Effects:

Redis useless ❌
Extra latency ❌
Wasted CPU/network ❌
🧠 Interview-Level Explanation

If asked:

👉 “When do you invalidate cache?”

You say:

I invalidate cache only on updates or deletes to prevent stale data.

For create, I populate cache immediately (write-through style) so the next read is fast.

🚀 Small Upgrade (Pro Move)

You can also cache by email:

await redisClient.set(`user:email:${email}`, JSON.stringify(newUser), { EX: 60 });
