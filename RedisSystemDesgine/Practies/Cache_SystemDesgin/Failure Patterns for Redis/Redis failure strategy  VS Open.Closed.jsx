Redis failure strategy

33. Redis failure strategy

Never assume:

Redis will never fail.

Production design should consider:

Redis unavailable
      ↓
What does API do?

For cache:

Redis DOWN
   ↓
Fallback to DB

For rate limiting:

Redis DOWN
   ↓
Choose fail-open or fail-closed

For payment locks:

Redis DOWN
   ↓
Don't blindly process payment

The correct behavior depends on the operation.



34. Fail-open vs fail-closed

Very important system-design concept.

Fail-open

Redis unavailable:

Allow request

Example:

Analytics cache

Maybe acceptable.

Fail-closed

Redis unavailable:

Reject request

Example:

Security-sensitive operation

But you should choose this deliberately rather than automatically.