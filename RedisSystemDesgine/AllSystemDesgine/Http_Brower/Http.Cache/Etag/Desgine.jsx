Client First Request                          Server
--------------------                        -----------------
GET /form                                    Receives request
(no If-None-Match header)                    Prepares response object

                                             Generate ETag:
                                             md5(JSON.stringify(obj)) -> "3b8d5f2d1a4c..."

                                             Respond:
                                             200 OK
                                             ETag: "3b8d5f2d1a4c..."
                                             JSON body { ... }

Client stores ETag: "3b8d5f2d1a4c..." in cache



Client Second Request (cached)               Server
------------------------                     -----------------
GET /form                                    Receives request
If-None-Match: "3b8d5f2d1a4c..."            Generate new ETag:
                                             md5(JSON.stringify(obj)) -> "3b8d5f2d1a4c..."

Compare client ETag vs server ETag
"If-None-Match" === etag? YES

Server responds:
304 Not Modified
(no body sent)

Client uses cached JSON



✅ Key Points:

First request → clientETag is undefined → server sends data + ETag.

Subsequent requests → browser sends If-None-Match with stored ETag.

If object unchanged → server returns 304 → saves bandwidth.

If object changed → new ETag → server sends new data + new ETag.