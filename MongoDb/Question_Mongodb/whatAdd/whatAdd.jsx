//Failure Pattern s

4️⃣ Key Points for Failure Awareness

failure event → logs every failed MongoDB query.

timeout event → logs slow queries.

open event → circuit breaker prevents DB overload.

fallback → keeps API alive even when DB is down.

Monitoring + alerts → you can hook these events to Prometheus / Grafana / Slack.