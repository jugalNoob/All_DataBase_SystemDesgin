📁 FINAL PROJECT FOLDER STRUCTURE
mini-db-engine/
│
├── src/
│   ├── server/
│   │     app.js
│   │     routes.js
│
│   ├── core/
│   │     db.js
│   │     engine.js
│   │     queryProcessor.js
│
│   ├── storage/
│   │     fileStorage.js
│   │     pageManager.js
│   │     wal.js
│
│   ├── index/
│   │     hashIndex.js
│   │     btreeIndex.js
│
│   ├── parser/
│   │     queryParser.js
│
│   ├── transaction/
│   │     lockManager.js
│   │     transactionManager.js
│
│   ├── replication/
│   │     leader.js
│   │     follower.js
│
│   └── utils/
│         logger.js
│         serializer.js
│
├── data/
│   ├── db.json
│   ├── wal.log
│
├── tests/
│   ├── db.test.js
│
├── package.json
└── README.md

🗓️ 30-DAY PLAN (STEP BY STEP)