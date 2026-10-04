5️⃣ Real Company Usage


| Company      | What they cache & why                                                                  |
| ------------ | -------------------------------------------------------------------------------------- |
| **Amazon**   | Homepage, top products, search results → avoids DB overload during Black Friday spikes |
| **Netflix**  | Movie metadata & thumbnails → faster streaming UI                                      |
| **Facebook** | Newsfeed posts → millions of GETs per second                                           |
| **Airbnb**   | Listings → frequent search queries need low latency                                    |
| **Uber**     | Nearby drivers & trip info → sub-100 ms responses                                      |



💡 Takeaways

Always check L1 first, then Redis, then DB.

Prewarm cache if you know spikes (Black Friday, 9 AM sales).

Use versioned keys to avoid stale data.

Parallel prewarming reduces startup time.

This is how top tech companies handle millions of GET requests per second with low latency.