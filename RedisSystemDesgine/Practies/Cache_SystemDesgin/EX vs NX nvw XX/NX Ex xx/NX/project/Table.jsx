| Project                       | How `NX` helps                                      |
| ----------------------------- | --------------------------------------------------- |
| **Idempotency system**        | Prevent the same request from being processed twice |
| **Distributed lock**          | Only one server gets the lock                       |
| **OTP system**                | Don't create another OTP while an active OTP exists |
| **Rate limiting**             | Initialize a counter/window only once               |
| **Cache stampede prevention** | One server becomes the cache-refresh worker         |
| **Job processing**            | Prevent duplicate job creation                      |
| **Unique username/email**     | Create a reservation only if it doesn't exist       |
| **Order creation**            | Prevent duplicate order processing                  |
| **Leader election**           | One server temporarily becomes leader               |
| **Session creation**          | Create a session only if one doesn't already exist  |
