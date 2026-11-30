2. How do you calculate write amplification?
The common storage-engine measurement is:
\[
\text{Write Amplification} =
\frac{\text{Bytes written to storage}}
{\text{Bytes written by application}}
\]

Example, following the definition used by RocksDB: 

GitHub



Application writes	Physical storage writes	Write amplification
10 MB	10 MB	1×
10 MB	30 MB	3×
10 MB	100 MB	10×

If your application writes 10 MB but the storage device writes 30 MB, the write amplification is 3×.

High write amplification can reduce write throughput and increase SSD wear