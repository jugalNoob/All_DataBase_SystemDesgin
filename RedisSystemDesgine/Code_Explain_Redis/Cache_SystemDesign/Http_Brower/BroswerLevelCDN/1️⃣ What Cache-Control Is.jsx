1️⃣ What Cache-Control Is

1️⃣ Browser Cache

This is controlled by HTTP headers and lets the browser reuse API responses without hitting network repeatedly.

Useful headers:

Cache-Control

Expires

ETag

Last-Modified

Example:

Cache-Control: public, max-age=60


👉 Browser will reuse response for 60 seconds without network.


#
1️⃣ What Cache-Control Is

Cache-Control is an HTTP response header that tells:

Browsers how long they can cache a response

CDNs / proxies how to cache and serve responses

Clients whether to revalidate data

It’s critical for reducing backend load because cached responses don’t need to hit your server.