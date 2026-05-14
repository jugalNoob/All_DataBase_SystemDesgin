🧠 4. Command Execution Flow (VERY IMPORTANT)

Example:

SET user:1 "Jugal"

Step-by-step:
Step 1: Client sends request

TCP request → Redis server

Step 2: Parser

Redis converts raw bytes → command object

SET → command type
user:1 → key
Jugal → value

Step 3: Lookup dictionary

Redis checks internal hash table

key → hash(user:1)

Step 4: Memory allocation

Stores value in RAM:

dict[key] = value

Step 5: Reply

Returns:

OK