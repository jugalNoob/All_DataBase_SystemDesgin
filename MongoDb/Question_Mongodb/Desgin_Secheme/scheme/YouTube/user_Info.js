2. YouTube (Videos & Comments)
The Concept: A single video can have millions of comments. If we put all comments inside the video document, it would break MongoDB's size limit (16MB per document). So, we keep them separate and reference the video.

Step 1: The Video Schema

JavaScript
const videoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  videoUrl: { type: String, required: true },
  views: { type: Number, default: 0 },
  
  // Who uploaded it? Reference the User model!
  uploaderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } 
});
Step 2: The Comment Schema (Using Refs)
Every comment points back to the video it belongs to, and the user who wrote it.

JavaScript
const commentSchema = new mongoose.Schema({
  text: { type: String, required: true },
  
  // Link to the Video
  videoId: { type: mongoose.Schema.Types.ObjectId, ref: 'Video' },
  // Link to the User who commented
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  
  likes: { type: Number, default: 0 }
});