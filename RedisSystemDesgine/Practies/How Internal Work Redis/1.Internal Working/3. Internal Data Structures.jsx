🧩 3. Internal Data Structures

Redis is NOT just a hash map.

It uses optimized structures:

1. String → SDS (Simple Dynamic String)
Better than C strings
Stores length + buffer
2. Hash → Hash Table
Used for objects like HSET
3. List → Linked List / QuickList
Modern Redis uses QuickList (linked list of ziplist)
4. Set → Hash Table / IntSet
If small integers → IntSet (memory optimized)
5. Sorted Set (ZSET)
Combination of:
Hash Map (for lookup)
Skip List (for ordering)