9. LRU vs LFU

This is extremely important.

Suppose:

iPhone:
accessed 10,000 times historically
last accessed 1 hour ago

Old Mouse:
accessed 2 times
last accessed 1 minute ago
LRU

Looks at recent access:

iPhone → old access
Old Mouse → recent access

So LRU may evict:

iPhone ❌
LFU

Looks at frequency:

iPhone → 10,000
Old Mouse → 2

So LFU chooses:

Old Mouse ❌

That's the key difference.#





10. When should you use LFU?

LFU is useful when:

Some data is consistently much more popular than other data.

Examples:

Trending products
Popular videos
Popular posts
Frequently accessed user profiles
Popular API responses
Recommendation data

Imagine an e-commerce site:

iPhone
MacBook
AirPods

are accessed millions of times.

You want these popular items to stay cached.

LFU can be useful here.