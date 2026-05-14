🔁 9. Key migration process (VERY IMPORTANT)

When moving slot 5000 from A → C:

Step 1: Mark slot as migrating

Node A:

slot 5000 → MIGRATING

Step 2: Redirect requests

If request comes:

GET key in slot 5000


Node A replies:

ASKING Node C

Step 3: Client follows redirect

Client:

→ Node C

Step 4: Final ownership

After migration:

Node C owns slot 5000
