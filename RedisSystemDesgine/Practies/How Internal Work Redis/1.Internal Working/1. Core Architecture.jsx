⚙️ 1. Core Architecture (Big Picture)

Redis internally has 4 major parts:

Client → Network Layer → Command Processor → Data Structures → Persistence (optional)

Flow:
Client sends command (SET, GET, HSET)
Redis parses request
Executes command in memory
Updates data structure
(Optional) writes to disk (AOF / RDB)