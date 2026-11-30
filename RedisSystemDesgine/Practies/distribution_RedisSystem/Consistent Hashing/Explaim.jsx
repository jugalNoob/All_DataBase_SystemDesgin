10. Consistent Hashing

Consistent hashing tries to minimize movement when nodes are added or removed.

Imagine a ring:

                    Node A
                     ●
                /         \
              /             \
          Node D             Node B
             ●               ●
              \             /
                \         /
                     ●
                   Node C

Keys are also mapped onto this ring.

key1 → Node A
key2 → Node B
key3 → Node C
key4 → Node D

When Node E is added:

                    Node A
                     ●
                /         \
              /             \
          Node D             Node B
             ●       ●       ●
                  Node E

Only some keys need to move.