$unionWith is not used as often as $lookup, but there are some real-world cases where it's very useful.

1. Current Users + Archived Users
Collections
users
archivedUsers

Get all users:

db.users.aggregate([
  {
    $unionWith: "archivedUsers"
  }
])

Use case:

Employee left company → moved to archive collection
Admin dashboard needs both active and archived users
2. Current Orders + Historical Orders

Large companies often separate old data.

currentOrders
historicalOrders

Query:

db.currentOrders.aggregate([
  {
    $unionWith: "historicalOrders"
  }
])

Use case:

E-commerce order history page
Reports across multiple years
3. Notifications from Multiple Sources

Collections:

emailNotifications
smsNotifications

Combine them:

db.emailNotifications.aggregate([
  {
    $unionWith: "smsNotifications"
  }
])

Use case:

Single notification feed
4. Logs from Different Services

Collections:

apiLogs
paymentLogs
db.apiLogs.aggregate([
  {
    $unionWith: "paymentLogs"
  }
])

Use case:

Monitoring dashboard
Admin analytics
5. Social Media Feed

Collections:

posts
reels
db.posts.aggregate([
  {
    $unionWith: "reels"
  }
])

Then sort by date.

Use case:

Mixed timeline/feed
Interview Perspective

For a Node.js backend fresher, interviewers are much more likely to ask:

$lookup
$group
$facet
$unwind
Indexes

than $unionWith.

If asked:

When would you use $unionWith?

You can answer:

"When data is stored in multiple collections with similar structures and I need a single combined result, such as current and archived records, logs from multiple services, or notifications from different sources."

For your projects

Since you're working with:

Node.js
MongoDB
Redis
Kafka

A practical example is:

activeUsers
archivedUsers

Use $unionWith in an admin API to show both active and archived users in one response. That's an easy real-world example to explain in interviews.