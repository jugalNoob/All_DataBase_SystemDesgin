Best Roadmap To Learn Redis Internals in 1 Month
Week 1 — Redis Core Foundation

Learn how Redis actually stores data.

Topics:

Redis architecture
Single-threaded event loop
In-memory database
RESP protocol
Redis object model
Redis data structures internally
Internal structures


| Redis Type | Internal DS                  |
| ---------- | ---------------------------- |
| String     | SDS (Simple Dynamic String)  |
| List       | QuickList                    |
| Hash       | HashTable + ZipList/ListPack |
| Set        | HashTable / IntSet           |
| ZSet       | SkipList + HashMap           |
| Stream     | Radix Tree + ListPack        |


Strings Internals

O(1)

Redis string lookup is usually constant time because of hash table access.

Learn:

SDS memory allocation
binary-safe strings
append optimization
embstr vs raw encoding



