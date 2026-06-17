20. Final Scalable JWT Architecture
                ┌─────────────────┐
                │ Auth Server     │
                │ RS256 Signer    │
                └────────┬────────┘
                         │
                  Public Keys
                         │
        ┌────────────────┼───────────────┐
        │                │               │
   API Gateway      Service A       Service B
        │                │               │
        └──── Verify JWT Locally ────────┘
                         │
                   Redis Cluster
                  (refresh tokens)
Interview-Level One-Line Answer

“JWT scales well because it is stateless. For production scale, companies use short-lived access tokens, Redis-backed refresh tokens, RS256 signing, API gateway verification, key rotation, and horizontal scaling without session sharing.”