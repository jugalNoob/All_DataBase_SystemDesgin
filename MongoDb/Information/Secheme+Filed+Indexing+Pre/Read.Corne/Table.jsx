| Feature               | Write Concern            | Read Concern                     |
| --------------------- | ------------------------ | -------------------------------- |
| Purpose               | Write consistency        | Read consistency                 |
| Controls              | Acknowledgment of writes | Visibility of data               |
| Example               | `w:1`, `w:"majority"`    | `local`, `majority`, `snapshot`  |
| Similar Kafka Concept | Producer ACKs            | Consumer consistency / isolation |
