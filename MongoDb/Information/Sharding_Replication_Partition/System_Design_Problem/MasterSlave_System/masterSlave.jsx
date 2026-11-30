Yes! ✅ You can call your diagram the Master–Slave Replication Design Pattern. In modern MongoDB terminology, call it the Primary–Secondary Replication Pattern.

Your flow is:
       Node.js Server
             |
             v
      +-------------+
      |   PRIMARY   |
      |   MongoDB   |
      +-------------+
             |
             | Replication
             v
      +-------------+
      |  SECONDARY  |
      |   MongoDB   |
      +-------------+


- Primary (Master): Handles writes and can also handle reads.
- Secondary (Slave): Replicates data from the primary and can serve reads when configured.
- Replication: Copies database changes to secondary members.

2 . 

            Node.js Application
                    |
                    | Insert flower
                    v
          +-------------------+
          |  PRIMARY (Leader) |
          |   MongoDB         |
          |                   |
          | Rose              |
          | Lotus             |
          +-------------------+
                    |
                    | Replication
                    v
          +-------------------+
          | SECONDARY         |
          | MongoDB           |
          |                   |
          | Rose              |
          | Lotus             |
          +-------------------+
