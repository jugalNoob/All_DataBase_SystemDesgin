

const LogBucketSchema = new mongoose.Schema({
  service: { type: String, index: true },
  bucketStart: { type: Date, index: true },
  bucketEnd: { type: Date },
  count: { type: Number, default: 0 },
  logs: [{
    message: String,
    level: { type: String, enum: ["INFO","WARN","ERROR"] },
    timestamp: { type: Date, index: true }
  }]
}, { timestamps: true });
