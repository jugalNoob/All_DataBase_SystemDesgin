import mongoose from "mongoose";

export const debug = async (req, res) => {
  try {
    // Check MongoDB connection
    const connection = mongoose.connection;

    // Current connection state
    const readyState = connection.readyState;

    // Database statistics
    const stats = await connection.db.stats();

    res.status(200).json({
      success: true,

      connection: {
        readyState: readyState,
        state: mongoose.STATES[readyState],
        host: connection.host,
        port: connection.port,
        database: connection.name
      },

      database: {
        collections: stats.collections,
        views: stats.views,
        documents: stats.objects,

        avgDocumentSize: stats.avgObjSize,

        dataSizeBytes: stats.dataSize,
        storageSizeBytes: stats.storageSize,

        indexes: stats.indexes,
        indexSizeBytes: stats.indexSize,

        totalSizeBytes: stats.totalSize
      }
    });

  } catch (error) {
    console.error("MongoDB debug error:", error);

    res.status(500).json({
      success: false,
      message: "MongoDB statistics failed",
      error: error.message
    });
  }
};