🧠 4. ONE-LINE MEMORY MODEL
INSERT = Write data + Update all indexes (B-Tree)
READ   = Use index (IXSCAN) → Jump directly to data
NO IDX = Scan everything (COLLSCAN)