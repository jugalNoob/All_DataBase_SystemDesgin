4. Jitter
Problem Solved

✅ Cache Avalanche

✅ Thundering Herd

Bad Example

All keys:

TTL=3600

At:

12:00 PM

Everything expires.

100000 Redis MISS
Jitter

Add randomness.

3600
3670
3720
3850
3900

Now expiration is spread out.

Code
const ttl =
  3600 + Math.floor(Math.random() * 300);
Analogy

School ends.

Bad:

1000 students leave together

Traffic jam.

Good:

Students leave at different times

No traffic.