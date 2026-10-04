⚙️ 4. Internal Memory + Eviction System

When memory is full:

Redis uses eviction policies.

📦 Policies:
1. LRU (Least Recently Used)

Removes old unused keys

2. LFU (Least Frequently Used)

Removes least accessed keys

3. Random eviction

Simple fallback

🧠 Internally:

Redis maintains metadata:

key → last_access_time
key → access_count