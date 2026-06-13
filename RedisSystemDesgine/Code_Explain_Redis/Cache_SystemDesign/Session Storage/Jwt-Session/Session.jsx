🟡 2. Redis Session
👉 What it is:

Server stores session data in Redis, and client only stores a session ID.

Flow:
Login → Server creates session → Store in Redis → Send sessionId cookie → Client sends sessionId → Server checks Redis
Example Redis data:
session:abc123 → { userId: 101, role: "admin" }


🟡 Redis Session = “Server remembers user”
Server stores session
Client only has ID
Like a hotel room key stored in hotel system

👉 Advantage:

You can logout instantly
You can revoke access anytime



🟡 Redis Session is used in:
Web apps (login systems)
Banking dashboards
Admin panels
Systems needing logout control

