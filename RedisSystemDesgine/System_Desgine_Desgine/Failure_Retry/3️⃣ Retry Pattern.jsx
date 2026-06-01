3️⃣ Retry Pattern


3️⃣ Retry Pattern

Purpose: Retry failed operations with delay/backoff.

async function retry(fn, retries = 3, delay = 200) {
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (err) {
      if (i === retries - 1) throw err;
      console.log(`Retrying... attempt ${i + 1}`);
      await new Promise(r => setTimeout(r, delay));
      delay *= 2; // exponential backoff
    }
  }
}

// Example
const data = await retry(() => redis.get("student:123"));


✅ Benefit: Handles transient failures like brief network issues.
