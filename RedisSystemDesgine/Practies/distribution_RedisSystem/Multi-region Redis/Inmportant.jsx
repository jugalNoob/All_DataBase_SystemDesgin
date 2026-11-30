Multi-region Redis

40. Multi-region Redis

For a global application:

                 Global Users
                      |
             Global Load Balancer
                /           \
               /             \
              v               v
         India Region      US Region
              |               |
              v               v
        Redis Cluster     Redis Cluster
              |               |
              v               v
           Database          Database

Now questions arise:

Where is the source of truth?
How is replication handled?
What happens during a region failure?
How much consistency is required?
What's the acceptable latency?
How are conflicts handled?

Multi-region Redis is significantly more complex than a single-region cluster.