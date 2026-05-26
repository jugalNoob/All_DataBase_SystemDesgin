🚀 Scaling idea:
Followers graph → sharded by userId
Feed → precomputed (Redis / Mongo fanout)
Likes → separate collection (avoid hot document)