🔥 Love this — idempotency trick questions are classic interviewer traps.
I’ll give you real questions, what candidates usually say (wrong), and the correct answer with reasoning — in easy language.

🧠 TRICK QUESTION 1
❓ Is POST always non-idempotent?

❌ Common wrong answer: Yes, POST is never idempotent.

✅ Correct answer:
POST is not idempotent by default, but it CAN be made idempotent using:

Idempotency keys

Unique constraints

Deduplication logic

📌 Example: Payment API with Idempotency-Key

🧠 TRICK QUESTION 2
❓ Is DELETE always idempotent?

❌ Common wrong answer: Yes, always.

✅ Correct answer:
DELETE is idempotent in final state, but:

First call deletes resource

Second call may return 404

👉 Final state is same → resource does not exist
👉 Still idempotent

🧠 TRICK QUESTION 3
❓ Is PATCH idempotent or not?

❌ Common wrong answer: PATCH is never idempotent.

✅ Correct answer:
PATCH is usually not idempotent, but can be idempotent depending on implementation.

📌 Example:

{ "email": "a@gmail.com" }


Calling multiple times → same result → idempotent

📌 Counter example:

{ "loginCount": "+1" }


Result changes → not idempotent

🧠 TRICK QUESTION 4
❓ Is GET the only safe method?

❌ Common wrong answer: Yes.

✅ Correct answer:

GET and HEAD are safe

PUT and DELETE are not safe (they change data)

But PUT & DELETE are idempotent

📌 Safe ≠ Idempotent

🧠 TRICK QUESTION 5
❓ Can a method be idempotent but not safe?

✅ Correct answer: YES

📌 Example:

DELETE /users/10


Not safe (data is deleted)

Idempotent (repeat → same result)

🧠 TRICK QUESTION 6
❓ If an API returns different status codes on retry, is it still idempotent?

✅ Correct answer: YES

Example:

First DELETE → 204

Second DELETE → 404

Final state is same → resource deleted
👉 Still idempotent

🧠 TRICK QUESTION 7
❓ Is PUT always safe to retry?

❌ Common wrong answer: Yes.

✅ Correct answer:
PUT is safe only if the request body is the same.
If body changes → result changes.

🧠 TRICK QUESTION 8
❓ Is idempotency about response or server state?

❌ Common wrong answer: Response.

✅ Correct answer:
Idempotency is about the final server state, not the response body.

🧠 TRICK QUESTION 9
❓ Can GET break idempotency?

✅ Correct answer:
Yes, if GET changes data (bad design).

❌ Example:

GET /increaseViewCount


GET should never modify server state.

🧠 TRICK QUESTION 10
❓ Is idempotency required for REST?

❌ Common wrong answer: Yes.

✅ Correct answer:
REST encourages idempotency but does not require all operations to be idempotent.

🧠 TRICK QUESTION 11
❓ Is retry logic safe for all APIs?

❌ Common wrong answer: Yes.

✅ Correct answer:
Retry is safe only for idempotent APIs unless idempotency keys are used.

🧠 TRICK QUESTION 12
❓ Can a POST return 200 and still be non-idempotent?

✅ Correct answer: YES
Status code does not determine idempotency.

🧠 TRICK QUESTION 13
❓ Does idempotency guarantee no duplicate data?

❌ Common wrong answer: Yes.

✅ Correct answer:
No — idempotency ensures final state, not side effects like logs or metrics.

🏆 INTERVIEW MIC-DROP ANSWER

Idempotency is about achieving the same final server state after repeated identical requests, regardless of response or status code.

🎯 Quick Memory Trick

Safe → No data change

Idempotent → Same final state

POST → Dangerous unless protected

PUT / DELETE → Safe to retry