3. How can you fix a hotspot?
Solution	      How it helps
Load balancing	   Distributes requests across servers
Caching	Reduces    repeated database queries
Read replicas	   Spreads read traffic across database copies
Sharding	        Distributes data across database partitions
Better partition    keys	Avoids sending most traffic to one partition
Rate limiting	    Limits excessive requests from a client




Important: A read replica can help with read-heavy hotspots, but it does not automatically solve a write-heavy hotspot. The solution depends on the bottleneck.