const messageSchema = new mongoose.Schema({
  // THE LINK: Which "Chat Room" or "DM" does this belong to?
  conversationId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Conversation', // A separate schema for Group/DM metadata
    required: true,
    index: true 
  },

  // THE SENDER
  sender: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },

  // THE RECIPIENT (For DMs)
  // Note: For group chats, we usually omit this and just use conversationId
  recipient: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User' 
  },

  content: {
    body: { type: String, required: true },
    messageType: { type: String, enum: ['text', 'image', 'system'], default: 'text' }
  },

  // "CHECK ONLINE" INTEGRATION (Read Receipts)
  deliveredTo: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    at: Date
  }],
  readBy: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    at: Date
  }]

}, { timestamps: true });