1. Failover

Failover means:

When the primary server crashes, MongoDB automatically switches another secondary node to become the new primary.

Example
Before Failure
Primary  ---> Writes
Secondary
Secondary

Clients write data to Primary.

Primary Crashes
Primary ❌ DOWN
Secondary
Secondary

MongoDB detects the failure.

After Failover
New Primary ✅
Secondary

One secondary becomes the new primary automatically.



:::::::::::::::::::: ----------------->>>


Why Important?

:-:Without failover:

Application downtime
Cannot write data
System outage

:-:With failover:

High availability
Automatic recovery
Production reliability



Real Company Use Case
Banking App

If payment DB server crashes:

Users should still transfer money
ATM should still work
Transactions continue

Failover makes this possible.