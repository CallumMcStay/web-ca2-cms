import mongoose from "mongoose";

const Schema = mongoose.Schema;

const SongSchema = new Schema({
  title: { type: String, required: true },
  album: String,
  releasedate: Date,
  favorite: Boolean,
  artistId: { type: Schema.Types.ObjectId, ref: 'Artist' },
  genre: { type: String, enum: ["Pop", "R&B", "Rock", "Jazz", "Classical", "Hip Hop"], required: true },
  created_at: Date,
  updated_at: Date,
});

const dateValidator = (date) => {
    return date <= new Date();
}
SongSchema.path("releasedate").validate(dateValidator);

export default mongoose.model("Song", SongSchema);
