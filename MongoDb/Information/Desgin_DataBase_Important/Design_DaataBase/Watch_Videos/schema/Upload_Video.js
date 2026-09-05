const uploadVideoSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    videoName: {
        type: String,
        required: true
    },

    videoUrl: {
        type: String,
        required: true
    },

    views: {
        type: Number,
        default: 0
    },

    process: {
        type: String,
        enum: ["PENDING", "ERROR", "COMPLETED"],
        default: "PENDING"
    },

    uploadTime: {
        type: Date,
        default: Date.now
    }

});

export const UploadVideo = mongoose.model("UploadVideo", uploadVideoSchema);



{
  "_id": "v1",
  "userId": "u1",
  "videoName": "Node.js Tutorial",
  "videoUrl": "/videos/node.mp4",
  "views": 10,
  "process": "COMPLETED"
}