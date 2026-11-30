⚙️ 2. Core Idea (Mental Model)

Redis internally =

TCP Server
   ↓
Command Parser (RESP)
   ↓
In-memory HashMap
   ↓
TTL cleanup loop
   ↓
Response
