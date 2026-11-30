XADD
  ↓
XREAD
  ↓
BLOCK
  ↓
XREAD + lastId
  ↓
XGROUP CREATE
  ↓
XREADGROUP
  ↓
XACK
  ↓
Pending Entries List
  ↓
Retry
  ↓
Dead Letter Stream