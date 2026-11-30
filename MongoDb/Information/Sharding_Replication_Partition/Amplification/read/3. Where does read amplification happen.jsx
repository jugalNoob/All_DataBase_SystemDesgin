3. Where does read amplification happen?
System	Example
MongoDB	Collection scan examines many documents
LSM-tree databases	A read checks multiple SSTable files
Distributed databases	A query contacts several nodes or replicas
Storage systems	Extra blocks are read to retrieve a small amount of useful data

In LSM-tree databases such as RocksDB, compaction and Bloom filters can help manage read costs, although each has trade-offs.