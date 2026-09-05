| MongoDB        | Kafka      | Meaning                   |
| -------------- | ---------- | ------------------------- |
| `w:0`          | `acks=0`   | No confirmation           |
| `w:1`          | `acks=1`   | Leader/Primary confirms   |
| `w:"majority"` | `acks=all` | Replicated before success |
Kafka ACKs
acks=0

Producer does not wait.

Producer ---> Broker

Fire and forget.

Fastest but risky.

acks=1
Producer ---> Leader Partition
               |
            Success

Leader acknowledges.

If leader crashes before followers replicate, data may be lost.

acks=all (or acks=-1)
Producer
    |
    v
Leader
  |
Follower1
  |
Follower2

Wait for all required in-sync replicas (ISR).

Most durable.

MongoDB Write Concern
w:0
App ---> Primary

No acknowledgment.

Like:

Kafka acks=0
w:1
App ---> Primary
          |
       Success

Primary acknowledges.

Like:

Kafka acks=1
w:"majority"
App
 |
Primary
 |
Secondary1
 |
Secondary2

Wait for majority replication.

Similar to:

Kafka acks=all