Problem	What happens	Main solution
Cache Penetration	Data doesn't exist	
Bloom Filter + Negative Cache + Rate Limit


| Situation               | Solution I would use                       |
| ----------------------- | ------------------------------------------ |
| Normal API              | Input validation + negative cache          |
| Public API              | Rate limiting + negative cache             |
| Huge dataset            | Bloom Filter + negative cache              |
| High traffic            | Request coalescing                         |
| Multiple Node servers   | Distributed lock/request coalescing        |
| Sensitive endpoint      | Authentication + authorization             |
| Random-ID attack        | Rate limiting + Bloom Filter               |
| Very expensive DB query | Negative cache + lock + query optimization |


1. Input validation
        ↓
2. Rate limiting
        ↓
3. Bloom Filter
        ↓
4. Redis positive cache
        ↓
5. Negative cache
        ↓
6. In-flight deduplication
        ↓
7. Distributed lock when multiple servers require coordination