const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  subscriptionType: { type: String, default: 'Standard' },
  
  // Watch History: An array of objects!
  watchHistory: [{
    // Link to the movie
    movieId: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie' },
    // How many minutes have they watched?
    progressInMinutes: { type: Number, default: 0 },
    lastWatchedAt: { type: Date, default: Date.now }
  }]
});