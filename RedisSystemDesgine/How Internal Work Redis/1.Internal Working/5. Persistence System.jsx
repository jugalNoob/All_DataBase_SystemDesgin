💾 5. Persistence System (VERY IMPORTANT)

Redis is memory-first, but it can persist data:

A) RDB (Snapshotting)
Takes full snapshot every X seconds
Fast restart
Risk: small data loss

👉 Like a "photo" of DB

B) AOF (Append Only File)
Every write command logged

Example:

SET A 1
SET B 2
DEL A


👉 Safer but slower than RDB

Hybrid:

Modern Redis uses both for reliability.