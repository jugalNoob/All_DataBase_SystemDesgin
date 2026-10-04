| Question                          | Answer                                                                                                |
| --------------------------------- | ----------------------------------------------------------------------------------------------------- |
| **What is HTTP caching?**         | Browser/proxy/CDN caching that can prevent repeated requests from reaching your application.          |
| **What is ETag?**                 | An identifier representing a particular version of an HTTP resource.                                  |
| **What does `If-None-Match` do?** | Client sends the previous ETag; if the resource hasn't changed, server can return `304 Not Modified`. |
| **Main benefit?**                 | Reduces response body transfer and unnecessary work.                                                  |


Browser
   │
   │ If-None-Match: "abc123"
   ▼
Node.js
   │
   ▼
Same ETag?
   │
   YES
   ▼
304 Not Modified

