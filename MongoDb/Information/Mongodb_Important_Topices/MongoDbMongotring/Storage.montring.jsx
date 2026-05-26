debugger. getcollectionName()array.forEach(element => {
import { MongoClient } from "mongodb";

async function checkCollectionsStorage(uri, dbName) {
    const client = new MongoClient(uri);
    try {
        await client.connect();
        const db = client.db(dbName);

        const collections = await db.listCollections().toArray();
        
        for (const coll of collections) {
            const collectionName = coll.name;

            // Get stats, scale in MB
            const stat = await db.collection(collectionName).stats({ scale: 1024 * 1024 });

            console.log(`Collection: ${collectionName}`);
            console.log(`  Document count: ${stat.count}`);
            console.log(`  Storage size: ${stat.storageSize} MB`);
            console.log(`  Total Index size: ${stat.totalIndexSize} MB`);
            console.log(`  Avg object size: ${stat.avgObjSize.toFixed(2)} MB`);
            console.log('-----------------------------------');
        }
    } catch (err) {
        console.error(err);
    } finally {
        await client.close();
    }
}

// Usage
const uri = "mongodb://localhost:27017";
const dbName = "yourDB";

checkCollectionsStorage(uri, dbName);
