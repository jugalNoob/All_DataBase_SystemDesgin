Yes. The main reason to use a message 
system is to avoid doing every task
 directly inside the request.

Direct update

Without messaging:

Client
  ↓
API
  ↓
Update Database
  ↓
Send Email
  ↓
Create Notification
  ↓
Update Analytics
  ↓
Response

The API has to do everything.

With messaging

Instead:

Client
  ↓
API / Producer
  ↓
Update Database
  ↓
Publish Message
  ↓
Response quickly
       │
       ▼
   Message System
       │
       ├──→ Email Consumer
       ├──→ Notification Consumer
       └──→ Analytics Consumer

For example, when a user signs up:

{
  type: "USER_CREATED",
  userId: 101,
  email: "jugal@gmail.com"
}

The Producer sends this message.

Then different Consumers can use it:

USER_CREATED
     │
     ├── Email service → Send welcome email
     │
     ├── Notification service → Create notification
     │
     └── Analytics service → Record signup
Why not directly call everything?

Because your API becomes tightly connected:

Signup API
 ├── Email
 ├── Notification
 ├── Analytics
 └── Database

If the email service is slow or down, your signup request 
can become slow or fail.

With messaging:

Signup API
    ↓
Publish event
    ↓
Done ✅

Consumers process the work separately.
But one important correction

Messaging is not necessarily only for updating data.

It is mainly for communication between components/services and asynchronous processing.

For example:

Send email
Process image
Generate AI response
Update analytics
Send notification
Process payment event
Synchronize services
Easy definition

Producer sends a message → message system carries/manages it → consumer receives and processes it.

And for your Node.js backend, think:

Direct call = "You do this now."

Message = "I am telling you this happened; process it."

That distinction is very important when learning Redis Pub/Sub, BullMQ, Kafka, and RabbitMQ.