🎥 Movies / Shows Collection
Content {
  _id: ObjectId,
  title: String,
  type: "movie" | "series",

  genres: [String],
  language: String,

  cast: [String],
  director: String,

  releaseYear: Number,

  videoUrl: String,
  thumbnailUrl: String,

  rating: Number,
  totalViews: Number
}