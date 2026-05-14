🧠 5. Instagram / Netflix Scale MongoDB Usage
📱 Instagram:
Uses MongoDB for:
User profiles
Posts metadata
Comments
Activity feeds
⚡ Architecture pattern:
User → API → Cache (Redis)
            ↓
         MongoDB
            ↓
     Sharded clusters

🔥 Feed generation:

Two models:

1. Fan-out on write
push posts to followers feed
2. Fan-out on read
compute feed on request
🧠 Netflix:

Uses MongoDB for:

user profiles
recommendation metadata
logging systems

But NOT for:

streaming video (uses object storage)