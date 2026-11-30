4. Remember the difference
Type	Meaning
Read amplification	Extra work or data read to answer a query
Write amplification	Extra physical writes caused by logical writes
Space amplification	Extra storage used compared with logical data

Interview answer: "Read amplification occurs when serving a read requires examining or reading more data than the application needs. We can reduce it with suitable indexes, efficient queries, caching, and storage-engine optimizations."

For your Node.js + MongoDB + Redis projects, start with MongoDB indexes and explain("executionStats"), then add Redis caching for frequently requested data.