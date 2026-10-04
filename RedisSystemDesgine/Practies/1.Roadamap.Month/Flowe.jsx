Node.js redis.set()
        ↓
RESP protocol
        ↓
TCP socket
        ↓
Redis event loop
        ↓
Command parser
        ↓
RedisObject creation
        ↓
Hash table insertion
        ↓
SDS string allocation
        ↓
embstr/raw encoding
        ↓
Memory allocation
        ↓
Response returned