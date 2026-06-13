Producer
   |
 XADD
   |
   v

+------------------+
|   emailStream    |
+------------------+
          |
          |
   +---------------+
   | emailWorkers  |
   +---------------+

      /    |    \
     /     |     \

worker1 worker2 worker3

   |        |       |
   |        |       |
 XREADGROUP XREADGROUP XREADGROUP

   |        |       |

 Process Messages

   |        |       |

    ------XACK------