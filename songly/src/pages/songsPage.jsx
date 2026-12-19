import Song from '../components/Song';
import AddSongForm from '../components/Form';
import { useState, useEffect } from 'react';
import { getSongs, addSong, deleteSong, updateSong, addSongToFavorites, getFavoriteSongs } from "../api/songly-api";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';

function SongsPage() {

  const [songState, setSongState] = useState({ songs: [] });
  const [editState, setEditState] = useState({ edit: false, id: null });
  const [favoriteIds, setFavoriteIds] = useState([]);

  useEffect(() => {
    getSongs().then(songs => {
      setSongState({ songs: songs });
    });
    getFavoriteSongs().then(favoriteSongs => {
      const favoriteIds = favoriteSongs.map(song => song._id);
      setFavoriteIds(favoriteIds);
    });
  }, []);

  const [formState, setFormState] = useState({
    title: "",
    album: "",
    releasedate: "",
    genre: ""
  });

  const favoriteSongHandler = async (songIndex) => {
    const songs = [...songState.songs];
    const songId = songs[songIndex]._id;
    if (favoriteIds.includes(songId)) return;
    await addSongToFavorites(songId);
    setFavoriteIds([...favoriteIds, songId]);
  }

  const deleteHandler = (songIndex) => {
    const songs = [...songState.songs];
    const id = songs[songIndex]._id;
    songs.splice(songIndex, 1);
    deleteSong(id);
    setSongState({ songs });
  }

  const editHandler = (songIndex) => {
    const songs = [...songState.songs];
    setEditState({ edit: true, id: songs[songIndex]._id });
    setFormState({
      title: songs[songIndex].title,
      album: songs[songIndex].album,
      releasedate: songs[songIndex].releasedate.slice(0, 10),
      genre: songs[songIndex].genre
    });
  }

  const cancelEditHandler = () => {
    setEditState({ edit: false, id: null });
    setFormState({
      title: "",
      album: "",
      releasedate: "",
      genre: ""
    });
  }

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
  }

  console.log(formState);
  
  const formSubmitHandler = async (event) => {
    event.preventDefault();
    const songs = songState.songs ? [...songState.songs] : [];
    const form = { ...formState };
    if (editState.edit) {
      const index = songs.findIndex(song => song._id === editState.id);
      const editedSong = { ...songs[index], ...form };
      await updateSong(editedSong);
      songs[index] = editedSong;
      setEditState({ edit: false, id: null });
    } else {
      const newSong = await addSong(form);
      songs.push(newSong);
    }
     setSongState({ songs });
     setFormState({
      title: "",
      album: "",
      releasedate: "",
      genre: ""
    });
  }

  return (
    <>
      {/* Song Card Grid */}
      <Container maxWidth="md" component="main">
        <Grid
          container
          spacing={5}
          sx={{
            justifyContent: "center"
          }}
        >
          {songState.songs.map((song, index) => (
            <Song
              title={song.title}
              album={song.album}
              releasedate={song.releasedate}
              favorite={favoriteIds.includes(song._id)}
              genre={song.genre}
              key={song._id}
              deleteSong={() => deleteHandler(index)}
              editSong={() => editHandler(index)}
              favoriteSong={() => favoriteSongHandler(index)}
            />
          ))}
        </Grid>
      </Container>
      {/* End Song Card Grid */}

      {/* Footer - Add Song Form */}
      <Container
        component="footer"
        sx={{
          borderTop: (theme) => `1px solid ${theme.palette.divider}`,
          my: 6,
          py: 6,
        }}
      >
        <Grid container sx={{
          justifyContent: "center"
        }}>
          <AddSongForm
            submit={formSubmitHandler}
            change={formChangeHandler}
            form={formState}
            editing={editState.edit}
            cancel={cancelEditHandler}
          />
        </Grid>
      </Container>
      {/* End Footer */}

    </>
  );
}

export default SongsPage;
