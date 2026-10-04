7. Version-Based Invalidation

Instead of deleting, change the cache key version.

student:v1

After an update:

student:v2

Old cache:

student:v1

New cache:

student:v2

No need to delete immediately; the old version expires later.