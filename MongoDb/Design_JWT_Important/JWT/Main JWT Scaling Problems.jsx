10M users
100K requests/sec


| Problem                         | Why                           |
| ------------------------------- | ----------------------------- |
| Signature verification CPU cost | Every request verifies JWT    |
| Token revocation                | JWT is stateless              |
| Large token size                | Network overhead              |
| Refresh token management        | Huge concurrent refresh       |
| Secret rotation                 | Multiple servers              |
| Microservice auth               | Every service verifying token |
| Blacklist scaling               | Logout handling               |
