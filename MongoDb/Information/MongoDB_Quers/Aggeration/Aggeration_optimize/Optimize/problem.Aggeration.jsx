18. Real Interview-Level Question

“How do you optimize slow aggregation?”

Strong answer:

1. Check explain plan
2. Avoid COLLSCAN
3. Push match early
4. Reduce lookup size
5. Use projection
6. Reduce unwind explosion
7. Use compound indexes
8. Precompute heavy analytics
9. Use allowDiskUse only if necessary
10. Monitor executionStats

That sounds like a senior backend engineer.