const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true, trim: true },
  lastName: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
  age: { type: Number, min: 18, max: 100, default: 18 },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now, immutable: true },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);



Quick Visual Rules

Type + required → ensures field exists with correct type.

Default → auto-fill missing fields.

Unique + sparse → optional but unique (for partially filled fields).

Enum / match / min/max → validation constraints.

Ref → relations between collections.

Immutable → audit fields like createdAt.

TTL / expires → temporary data cleanup.