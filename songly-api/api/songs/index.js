import express from "express";
import Song from "./songModel";
import asyncHandler from "express-async-handler";

const router = express.Router(); // eslint-disable-line

// Get an artist's songs
router.get("/", async (req, res) => {
  const songs = await Song.find({ artistId: `${req.artist._id}` });
  res.status(200).json(songs);
});

// create a song
router.post(
  "/",
  asyncHandler(async (req, res) => {
    const newSong = req.body;
    newSong.artistId = req.artist._id;
    const song = await Song(newSong).save();
    res.status(201).json(song);
  }),
);

// get songs from favorites
router.get("/api/songs/favorites", async (req, res) => {
  const songs = await Song.find({ artistId: req.artist._id, favorite: true });
  res.status(200).json(songs);
});

// Post a song to favorites
router.post("/api/songs/favorites/:id", async (req, res) => {
  const songId = req.params.id;
  const song = await Song.findOne({ _id: songId, artistId: req.artist._id });
  if (!song) {
    return res.status(404).json({ code: 404, msg: "Song not found" });
  }
  song.favorite = true;
  await song.save();
  res.status(200).json({ code: 200, msg: "Song added to favorites" });
});

// put a song to favorites

// delete a song from favorites

//Update Song
router.put("/:id", async (req, res) => {
  if (req.body._id) delete req.body._id;
  const result = await Song.updateOne(
    {
      _id: req.params.id
    },
    req.body,
    { runValidators: true },
  );
  if (result.matchedCount) {
    res.status(200).json({ code: 200, msg: "Song Updated Successfully" });
  } else {
    res.status(404).json({ code: 404, msg: "Unable to find Song" });
  }
});

//Delete Song
router.delete("/:id", async (req, res) => {
  const result = await Song.deleteOne({
    _id: req.params.id,
    artistId: req.artist._id,
  });
  if (result.deletedCount) {
    res.status(204).json();
  } else {
    res.status(404).json({ code: 404, msg: "Unable to find Song" });
  }
});

router.get("/artist", async (req, res) => {
  const songs = await Song.find({ artistId: req.artist._id }).populate(
    "artistId",
    "artistname",
  );
  res.status(200).json(songs);
});

export default router;
