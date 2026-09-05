🚀 3. Kafka Event Processing Style Pipeline (Your Domain 🔥)
🎯 Problem

Process logs/events:

group by event type
count events per minute
filter only ERROR logs
📦 Data
{
  eventType: "ERROR",
  service: "auth-service",
  timestamp: ISODate()
}
✅ Pipeline
db.logs.aggregate([
  {
    $match: {
      eventType: "ERROR"
    }
  },
  {
    $group: {
      _id: {
        service: "$service",
        minute: {
          $dateTrunc: {
            date: "$timestamp",
            unit: "minute"
          }
        }
      },
      errorCount: { $sum: 1 }
    }
  },
  {
    $sort: { errorCount: -1 }
  }
])
🧠 Real Use
monitoring systems (Datadog, New Relic)
microservices logs
Kafka consumers dashboards