import FavoriteSong from "../components/FavoriteSong";
import EditSongForm from "../components/Form";
import { useState, useEffect } from "react";
import {updateSong,  getFavoriteSongs, removeSongFromFavorites, clearFavorites} from "../api/songly-api";
import Grid from "@mui/material/Grid";
import Container from "@mui/material/Container";
import PlaylistRemoveIcon from "@mui/icons-material/PlaylistRemove";
import { Box, Button } from "@mui/material";

function FavoriteSongsPage() {
  const [favoriteSongState, setFavoriteSongState] = useState({
    favouriteSongs: [],
  });
  const [editState, setEditState] = useState({ edit: false, id: null });

  useEffect(() => {
    getFavoriteSongs().then((songs) => {
      setFavoriteSongState({ favouriteSongs: songs });
    });
  }, []);

  const [formState, setFormState] = useState({
    title: "",
    album: "",
    releasedate: "",
    genre: "",
  });

  const removeFavoriteHandler = async (songIndex) => {
    const songs = [...favoriteSongState.favouriteSongs];
    const id = songs[songIndex]._id;
    songs.splice(songIndex, 1);
    await removeSongFromFavorites(id);
    setFavoriteSongState({ favouriteSongs: songs });
  };

  const editHandler = (songIndex) => {
    const songs = [...favoriteSongState.favouriteSongs];
    setEditState({ edit: true, id: songs[songIndex]._id });
    setFormState({
      title: songs[songIndex].title,
      album: songs[songIndex].album,
      releasedate: songs[songIndex].releasedate.slice(0, 10),
      genre: songs[songIndex].genre,
    });
  };

  const cancelEditHandler = () => {
    setEditState({ edit: false, id: null });
    setFormState({
      title: "",
      album: "",
      releasedate: "",
      genre: "",
    });
  };

  const clearFavoritesHandler = async () => {
    await clearFavorites();
    setFavoriteSongState({ favouriteSongs: [] });
  };

  const formChangeHandler = (event) => {
    let form = { ...formState };

    switch (event.target.name) {
      case "title":
        form.title = event.target.value;
        break;
      case "album":
        form.album = event.target.value;
        break;
      case "releasedate":
        form.releasedate = event.target.value;
        break;
      case "genre":
        form.genre = event.target.value;
        break;
      default:
        form = formState;
    }
    setFormState(form);
  };

  console.log(formState);

  const formSubmitHandler = async (event) => {
    event.preventDefault();
    const songs = favoriteSongState.favouriteSongs
      ? [...favoriteSongState.favouriteSongs]
      : [];
    const form = { ...formState };
    if (editState.edit) {
      const index = songs.findIndex((song) => song._id === editState.id);
      const editedSong = { ...songs[index], ...form };
      await updateSong(editedSong);
      songs[index] = editedSong;
      setEditState({ edit: false, id: null });
    }
    setFavoriteSongState({ favouriteSongs: songs });
    setFormState({
      title: "",
      album: "",
      releasedate: "",
      genre: ""
    });
  };

  return (
    <>
      {/* Song Card Grid */}
      <Container maxWidth="md" component="main">
        {favoriteSongState.favouriteSongs.length > 0 && (
          <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
          <Button
            variant="contained"
            size="small"
            sx={{ backgroundColor: "#E22134", color: "#FFFFFF" }}
            onClick={clearFavoritesHandler}
          >
            <PlaylistRemoveIcon /> Clear Favorites
          </Button>
        </Box>
        )}

        <Grid
          container
          spacing={5}
          sx={{
            justifyContent: "center"
          }}
        >
          {favoriteSongState.favouriteSongs.map((song, index) => (
            <FavoriteSong
              title={song.title}
              album={song.album}
              releasedate={song.releasedate}
              favorite={true}
              genre={song.genre}
              key={song._id}
              removeFavorite={() => removeFavoriteHandler(index)}
              editSong={() => editHandler(index)}
            />
          ))}
        </Grid>
      </Container>
      {/* End Song Card Grid */}

      {/* Footer - Add Song Form */}
      {editState.edit && (
        <Container
          component="footer"
          sx={{
            borderTop: (theme) => `1px solid ${theme.palette.divider}`,
            my: 6,
            py: 6,
          }}
        >
          <Grid
            container
            sx={{
              justifyContent: "center",
            }}
          >
            <EditSongForm
              submit={formSubmitHandler}
              change={formChangeHandler}
              form={formState}
              editing={editState.edit}
              cancel={cancelEditHandler}
            />
          </Grid>
        </Container>
      )}
      {/* End Footer */}
    </>
  );
}

export default FavoriteSongsPage;
