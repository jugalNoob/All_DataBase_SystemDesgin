// 🚀 Better Design (Interview Level 🔥)

// Instead of storing each message as separate doc → use Conversation + Messages

// 3️⃣ Conversation Schema
const conversationSchema = new mongoose.Schema({
    participants: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        }
    ]
}, { timestamps: true })