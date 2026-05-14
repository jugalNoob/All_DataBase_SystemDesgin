import { MongoClient } from "mongodb";

async function checkMongoStorage(uri, dbName) {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    const db = client.db(dbName);

    const collections = await db.listCollections().toArray();
    let totalStorage = 0;
    let totalIndex = 0;

    console.log(`\n📊 Storage Report for DB: ${dbName}\n`);

    for (const coll of collections) {
      const collectionName = coll.name;

      // Stats with MB scale
      const stat = await db.collection(collectionName).stats({ scale: 1024 * 1024 });

      const storageSizeMB = stat.storageSize.toFixed(2);
      const totalIndexSizeMB = stat.totalIndexSize.toFixed(2);
      const avgObjSizeMB = stat.avgObjSize ? stat.avgObjSize.toFixed(2) : 0;

      totalStorage += stat.storageSize;
      totalIndex += stat.totalIndexSize;

      console.log(`📂 Collection: ${collectionName}`);
      console.log(`  - Documents: ${stat.count}`);
      console.log(`  - Storage Size: ${storageSizeMB} MB`);
      console.log(`  - Total Index Size: ${totalIndexSizeMB} MB`);
      console.log(`  - Average Document Size: ${avgObjSizeMB} MB`);

      // Optional: per-index breakdown
      if (stat.indexSizes) {
        console.log("  - Index Breakdown:");
        for (const [indexName, size] of Object.entries(stat.indexSizes)) {
          console.log(`     • ${indexName}: ${(size / (1024*1024)).toFixed(2)} MB`);
        }
      }

      console.log('-----------------------------------');
    }

    console.log(`💾 Total Storage Size: ${totalStorage.toFixed(2)} MB`);
    console.log(`🗃 Total Index Size: ${totalIndex.toFixed(2)} MB\n`);

  } catch (err) {
    console.error("Error fetching stats:", err);
  } finally {
    await client.close();
  }
}

// Usage
const uri = "mongodb://localhost:27017";
const dbName = "yourDB";

checkMongoStorage(uri, dbName);
