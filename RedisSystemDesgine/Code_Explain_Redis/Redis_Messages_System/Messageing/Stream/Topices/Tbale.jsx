| Command         | Meaning                      |
| --------------- | ---------------------------- |
| `XADD`          | Add message                  |
| `XRANGE`        | Read messages                |
| `XREAD`         | Consume messages             |
| `XGROUP CREATE` | Create consumer group        |
| `XREADGROUP`    | Read as consumer group       |
| `XACK`          | Mark processed               |
| `XPENDING`      | View unacknowledged messages |
| `XDEL`          | Delete message               |
| `XLEN`          | Count messages               |


XPENDING   -> View unacknowledged messages
XCLAIM     -> Transfer stuck messages to another consumer
XINFO      -> Inspect stream/groups
XTRIM      -> Limit stream size