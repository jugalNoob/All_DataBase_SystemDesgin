5. Where does write skew matter?
- Hospital staffing: at least one doctor must remain on duty.
- Banking: account or transfer rules must remain valid.
- Booking systems: rooms or seats must satisfy availability rules.
- Inventory: stock must not become negative because concurrent transactions make decisions from stale snapshots.
Interview answer: "Write skew is a concurrency anomaly in which two transactions read overlapping data, update different records, and both commit, violating a cross-record business constraint. It can be prevented using serializable transactions or carefully designed locking and coordination."