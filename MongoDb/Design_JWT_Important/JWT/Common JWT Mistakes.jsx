19. Common JWT Mistakes

| Mistake                 | Problem        |
| ----------------------- | -------------- |
| Long expiry             | Hard revoke    |
| Huge payload            | Slow network   |
| DB lookup every request | Kills scaling  |
| No refresh token        | Bad UX         |
| HS256 everywhere        | Security risk  |
| No key rotation         | Dangerous      |
| Storing secrets in code | Security issue |
