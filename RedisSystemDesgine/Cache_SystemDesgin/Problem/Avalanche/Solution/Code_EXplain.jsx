1. Random TTL — best fit for Cache Avalanche

Suppose you have:

User cache     TTL = 60s
Product cache  TTL = 60s
Post cache     TTL = 60s
Order cache    TTL = 60s

They can all expire together:

60s
 ↓
ALL EXPIRE
 ↓
DB receives huge traffic 💥

Instead:

function randomTTL(baseTTL, jitter) {
    return baseTTL + Math.floor(Math.random() * jitter);
}

const ttl = randomTTL(60, 20);

console.log(ttl);

Possible results:

64
71
78
63
69

So:

user     → 64s
product  → 71s
post     → 78s
order    → 63s

Now expiration is spread out.

2. Better production pattern

You can make the jitter percentage-based:

function jitterTTL(baseTTL, percentage = 0.2) {

    const jitter = baseTTL * percentage;

    return Math.floor(
        baseTTL + Math.random() * jitter
    );
}

const ttl = jitterTTL(300, 0.2);

console.log(ttl);

For:

baseTTL = 300 seconds
20% jitter

you get approximately:

300 → 360 seconds

So different cache keys don't all expire at exactly 300 seconds.

3. Exponential Backoff + Jitter

This is different.

Suppose your cache/database becomes temporarily unavailable and many workers retry:

Request
  ↓
Failure
  ↓
Retry
  ↓
Failure
  ↓
Retry
  ↓
Failure

If everyone retries at the same time:

1 sec → everyone retries
2 sec → everyone retries
4 sec → everyone retries

You create another traffic spike.

So use:

Exponential Backoff
        +
Jitter

Example:

function retryDelay(attempt) {

    const base = 1000;

    const exponential = base * (2 ** attempt);

    const jitter = Math.random() * exponential;

    return Math.floor(jitter);
}

console.log(retryDelay(0));
console.log(retryDelay(1));
console.log(retryDelay(2));
console.log(retryDelay(3));

Possible delays:

Attempt 0 → 500ms
Attempt 1 → 1200ms
Attempt 2 → 3100ms
Attempt 3 → 6500ms

The exact values are random.

