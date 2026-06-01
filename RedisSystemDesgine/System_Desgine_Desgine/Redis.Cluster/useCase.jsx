Real Project Example

Instagram-like Feed:

feed:user:1
feed:user:2
feed:user:3
...
feed:user:100000000

One Redis cannot hold everything.

Cluster distributes data.

feed:user:1     → Node A
feed:user:2     → Node B
feed:user:3     → Node C