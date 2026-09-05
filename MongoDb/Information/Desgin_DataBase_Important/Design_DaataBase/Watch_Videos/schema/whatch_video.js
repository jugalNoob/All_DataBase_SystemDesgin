const watchHistorySchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    videoId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "UploadVideo",
        required: true
    },

    watchTime: {
        type: Number,
        default: 0
    },

    watchedAt: {
        type: Date,
        default: Date.now
    }

});

export const WatchHistory = mongoose.model("WatchHistory", watchHistorySchema);



{
   "userId":"u2",
   "videoId":"v1",
   "watchTime":320,
   "watchedAt":"2026-07-13"
}