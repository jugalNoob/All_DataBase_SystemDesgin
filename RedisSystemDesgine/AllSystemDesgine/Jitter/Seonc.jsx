🔥 Production-Level Cache Jitter (Better Version)
function cacheTTL(baseTTL) {
  const jitter = baseTTL * 0.2; // 20% variation
  return Math.floor(
    baseTTL - jitter + Math.random() * (jitter * 2)
  );
}


If baseTTL = 100:

Range becomes:

80 → 120 seconds


Much safer.

🏆 Real Systems That Use Cache Jitter

Netflix

Amazon Web Services

Cloudflare

Google

All distributed caching layers use TTL randomization.

🎯 Interview-Level Answer

If interviewer asks:

Why add jitter to cache TTL?

Answer:

To prevent cache stampede by ensuring cached keys do not expire simultaneously, thereby protecting the database from sudden traffic spikes.

🧠 Final Answer to You

Can you use your exponential jitter code for cache?

👉 No.
👉 But you can adapt the randomness part.
👉 Remove exponential growth.