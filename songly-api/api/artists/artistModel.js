import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const Schema = mongoose.Schema;

const ArtistSchema = new Schema({
  artistname: { type: String, unique: true, required: true},
  password: {type: String, required: true},
  favoriteSongs: [{ type: Schema.Types.ObjectId, ref: 'Song' }],
});

ArtistSchema.methods.comparePassword = async function (passw) {
    return await bcrypt.compare(passw, this.password);
};

ArtistSchema.statics.findByArtistName = function (artistname) {
  return this.findOne({ artistname: artistname });
};

ArtistSchema.pre('save', async function() {
    const saltRounds = 12;
    if (this.isModified('password') || this.isNew) {
        try{
            const hash = await bcrypt.hash(this.password, saltRounds);
            this.password = hash;
        } catch (error) {
            throw new Error(error);
        }
    }
});

export default mongoose.model('Artist', ArtistSchema);
