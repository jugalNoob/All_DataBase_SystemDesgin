📡 8. Pub/Sub internally

Redis has internal channels:

PUBLISH channel msg
SUBSCRIBE channel


Flow:

message stored temporarily
broadcast to all subscribers
not persisted