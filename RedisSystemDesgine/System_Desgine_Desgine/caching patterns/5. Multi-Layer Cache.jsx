5. Multi-Layer Cache

Used by large companies.

Flow


Browser Cache

       │
       ▼

CDN Cache

       │
       ▼

 Negix Cache       

Node Memory (L1)

       │
       ▼
Redis (L2)
       │
       ▼


MongoDB
Example

User opens Instagram.

Step 1

Browser already has image.

Browser Hit

No network.

Step 2

Browser miss.

CDN Hit

Cloudflare serves image.

Step 3

CDN miss.

Node Memory Hit

Fast.

Step 4

Node miss.

Redis Hit

Still fast.

Step 5

Redis miss.

MongoDB

Slowest.