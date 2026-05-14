| Feature       | Redis Cluster  | Traditional DB      |
| ------------- | -------------- | ------------------- |
| Sharding unit | hash slots     | ranges / hashing    |
| Routing       | client-side    | server/router       |
| Speed         | very fast      | slower              |
| complexity    | medium         | high                |
| rebalancing   | slot migration | data redistribution |
