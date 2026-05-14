🏗️ 5. Cluster architecture
            Client
               |
       -------------------
       |        |        |
     Node A   Node B   Node C
   (slots 0-5k) ...


Each node owns a range of hash slots, not random keys.