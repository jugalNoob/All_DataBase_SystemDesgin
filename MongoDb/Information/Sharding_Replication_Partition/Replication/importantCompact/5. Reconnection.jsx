

5. Reconnection

Reconnection means:

Applications reconnect automatically after failover.




What Happens During Failover?

Primary changes.

Old connection becomes invalid.

MongoDB drivers detect new primary and reconnect.



Example in Node.js

Using Mongoose:

mongoose.connect(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})

MongoDB driver automatically:

discovers replica set
reconnects
routes writes to new primary



::--::

Without Reconnection Handling

Problems:

App crashes
Connection refused
Requests fail



                ┌─────────────┐
                │ Application │
                └──────┬──────┘
                       │
             Replica Set Connection
                       │
       ┌───────────────┼───────────────┐
       │               │               │
   Primary         Secondary       Secondary
       │
    Oplog


    