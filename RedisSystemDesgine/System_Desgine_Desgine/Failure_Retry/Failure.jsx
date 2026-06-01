🔵 Level 5 – Failure & Reliability



❓ What happens if Redis fails?

💥 Impact:

All traffic goes to DB → crash


❓ How to handle Redis failure?

✅ Techniques:

Circuit Breaker
Fallback to DB
Graceful degradation
Rate limiting
local Handle Cache 


❓ What is Circuit Breaker?

Stops calling failing service

States:

Closed
Open
Half-open


❓ What is Graceful Degradation?

Return limited functionality instead of failure

Example:

Show cached/stale data