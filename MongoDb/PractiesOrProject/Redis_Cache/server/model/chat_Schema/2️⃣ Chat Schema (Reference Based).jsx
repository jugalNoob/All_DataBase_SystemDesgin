2️⃣ Chat Schema (Reference Based)
import mongoose from 'mongoose'

const chatSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    sendId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },

    message: {
        type: String
    }

}, { timestamps: true })

export const Chat = mongoose.model('Chat', chatSchema)