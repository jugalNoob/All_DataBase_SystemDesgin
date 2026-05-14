Good—this is exactly the kind of question interviewers ask to check if you really understand system design.

SWR is powerful, but using it everywhere is a mistake. Let’s make it very clear.

🚫 When NOT to Use SWR
❌ 1. Real-Time Critical Data
Example:
Bank balance 💰
Payment status
Stock trading price

👉 Why not?

SWR may return OLD data ❌

Problem:
User sees ₹1000
Actual balance = ₹0


💥 Serious issue

❌ 2. Write-heavy Systems
Example:
Chat messages 💬
Live comments
Notifications

👉 Why not?

Data changes every second
Cache becomes stale instantly


SWR becomes useless here.

❌ 3. Strong Consistency Required
Example:
Order status (placed → shipped → delivered)
Ticket booking 🎟️
Inventory (limited stock)

👉 Why not?

Old data = wrong decision

Example:
SWR shows "Available"
Actual = Out of stock


💥 Bad UX + business loss

❌ 4. Security / Auth Data
Example:
JWT validation
User permissions
Role-based access

👉 Why not?

Old permission = security risk ❌

Example:
User role changed → admin removed
SWR still returns old role = admin 😬

❌ 5. Low Traffic APIs
Example:
Internal admin panel
Rarely used endpoints

👉 Why not?

No need for SWR complexity
Just query DB directly

✅ When You SHOULD Use SWR

Just to balance your understanding:

✔ User profiles
✔ Product pages
✔ Dashboard stats
✔ Social media feeds

👉 Data changes slowly + speed matters

🎯 Simple Rule (Remember This)
If stale data is OK → use SWR ✅
If stale data is dangerous → DO NOT use ❌

🧠 Interview Answer (Perfect)

Say this:

“SWR should not be used in systems requiring strong consistency, such as financial transactions, real-time updates, or security-sensitive data, because it can serve stale responses.”

⚡ Real Insight

Senior engineers don’t ask:

“Can I use SWR?”

They ask:

“What happens if data is slightly old?”

👉 That decides everything.

🚀 If You Want Next Level

I can show you:

👉 
Hybrid system (SWR + real-time updates using WebSockets/Kafka)
👉 
Used in Netflix / Uber style systems