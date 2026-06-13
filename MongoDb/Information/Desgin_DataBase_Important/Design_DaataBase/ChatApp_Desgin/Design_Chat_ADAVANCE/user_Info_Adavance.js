const userSchema = new mongoose.Schema({
  // 1. COMPLEX NAME OBJECT
  name: {
    first: { type: String, required: true, trim: true },
    last: { type: String, trim: true },
    display: { type: String }, // e.g., "The Code Master"
  },

  // 2. MULTIPLE EMAILS (Array of Objects)
  // Allows a user to have a primary email and backup emails
  emails: [{
    address: { type: String, lowercase: true, unique: true },
    isPrimary: { type: Boolean, default: false },
    isVerified: { type: Boolean, default: false }
  }],



  // 3. ADVANCED PRESENCE (The "Check Online" Logic)
  presence: {
    status: { 
      type: String, 
      enum: ['online', 'offline', 'away', 'busy'], 
      default: 'offline' 
    },
    lastActive: { type: Date, default: Date.now },
    socketId: { type: String } // Crucial for real-time WebSockets
  },


  

  // 4. ACCOUNT SETTINGS
  settings: {
    notifications: { type: Boolean, default: true },
    theme: { type: String, default: 'dark' }
  }

}, { timestamps: true });

// Virtual field: Full Name (Not stored in DB, but generated on the fly)
userSchema.virtual('fullName').get(function() {
  return `${this.name.first} ${this.name.last}`;
});