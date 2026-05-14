Client ──► API (Middleware Idempotency)
           │
           ▼
       Validation
           │
           ▼
   Produce Event to Kafka  (idempotent producer)
           │
           ├────► Early HTTP Response (202 / 200 OK)
           │
           ▼
  Cache Invalidation
           │
           └────► Cache-Through / Cache-Aside reads still work
                  (but serve fresh data after invalidation)

Kafka Topic ──► Consumer Service ──► MongoDB (idempotent writes)





1. Client → sends POST /orders (with Idempotency-Key)

2. Order Service:
   → Check Redis (Idempotency)

3. If request already processed:
   → Return cached response ✅

4. Else:
   → Validate request

5. Write to MongoDB (source of truth)

6. Cache-Through:
   → Update Redis cache with new order data

7. Cache Invalidation:
   → Remove stale user-order cache

8. Kafka Producer:
   → Publish "order_created" event

9. Store response in Redis (Idempotency)

10. Return response to client
