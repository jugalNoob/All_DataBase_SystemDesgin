Netflix4.
 Netflix (Users & Watch History)
The Concept: Watch history is unique per user. Since a user's history usually only has a few hundred items, we can safely use an Array of References directly inside the User document.

Step 1: The Movie Schema

JavaScript
const movieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  genre: { type: String },
  durationInMinutes: { type: Number }
});