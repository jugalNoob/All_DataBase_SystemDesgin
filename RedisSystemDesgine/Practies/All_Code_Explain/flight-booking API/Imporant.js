flight-booking APIAh, yes — now I understand your main question.

You are asking: “For a real company like a flight-booking API, where prices, seats, and schedules change continuously, how does the API architecture work? Can I use my Redis + MongoDB setup for that?”

Yes, but the important difference is what data you cache.

Flight API example

Suppose a flight is:

Delhi → Mumbai
Flight: AI-101
Departure: 18:30
Seats: 12
Price: ₹5,420

The airline's source system may change:

18:30 → 18:35
Seats: 12 → 11
Price: ₹5,420 → ₹5,700

Your API cannot permanently trust an old Redis/MongoDB value.

A typical architecture is more like:

                 Airline / GDS / External Provider
                              ↓
                         Flight Data
                              ↓
                    Your Backend Service
                              ↓
              ┌───────────────┴───────────────┐
              ↓                               ↓
          MongoDB                          Redis
      persistent data                 short-lived cache
              ↓                               ↓
              └───────────────┬───────────────┘
                              ↓
                           Client
What MongoDB does

MongoDB can store relatively stable information:

airline
flightNumber
origin
destination
aircraft
schedule

For example:

{
  flightNumber: "AI-101",
  from: "DEL",
  to: "BOM",
  airline: "Air India"
}
What Redis does

Redis is useful for short-lived changing data:

flight:AI-101:DEL-BOM
{
  seats: 11,
  price: 5700,
  checkedAt: "..."
}

You might give it a very short TTL:

TTL = 10 seconds

or even shorter depending on the business requirement.

When user searches
GET /flights?from=DEL&to=BOM&date=2026-09-10

Your server:

              Request
                 ↓
              Redis?
          ┌──────┴──────┐
         YES            NO
          ↓              ↓
    return cached    External API
                         ↓
                      MongoDB
                         ↓
                       Redis
                         ↓
                      Response

But for real-time flight availability, you often don't simply do:

Redis → return

because the price/seat availability may have changed.

Instead, you can have:

Redis
 ↓
short TTL
 ↓
refresh from airline/provider
 ↓
update Redis
Background refresh

This is where your background_refresh/refresh.js idea becomes useful.

For example:

Every 5 seconds

AI-101
AI-102
AI-103
AI-104
   ↓
Fetch latest provider data
   ↓
Update Redis

Then users usually get fast responses from Redis while your backend keeps refreshing the data.

Your current project vs flight system

Your current:

MongoDB
   ↓
Redis
   ↓
NodeCache
   ↓
ETag

is good for mostly stable data.

For highly dynamic data, use:

External Provider
       ↓
Background Worker
       ↓
Redis
       ↓
API
       ↓
Client

MongoDB can be used for persistence/history, but Redis should not be treated as the permanent source of truth for things like seats and live prices.

And one important point: JSONPlaceholder cannot demonstrate this properly because its user data doesn't continuously change like airline inventory. You can use it to practice your REST API, MongoDB queries, Redis caching, ETags, etc., but a flight API needs a changing data source or a simulated producer that changes prices/seats.