import Song from '../components/Song';
import AddSongForm from '../components/Form';
import { useState, useEffect } from 'react';
import { getSongs, addSong, deleteSong, updateSong } from "../api/songly-api";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';

function SongsPage() {

  const [songState, setSongState] = useState({ songs: [] });

  useEffect(() => {
    getSongs().then(songs => {
      setSongState({ songs: songs });
    });
  }, []);

  const [formState, setFormState] = useState({
    title: "",
    description: "",
    deadline: "",
    priority: "Low"
  });

  //console.log(formState);

  const doneHandler = (songIndex) => {
    const songs = [...songState.songs];
    songs[songIndex].done = !songs[songIndex].done;
    updateSong(songs[songIndex]);
    setSongState({ songs });
  }

  const deleteHandler = (songIndex) => {
    const songs = [...songState.songs];
    const id = songs[songIndex]._id;
    songs.splice(songIndex, 1);
    deleteSong(id);
    setSongState({ songs });
  }

  const formChangeHandler = (event) => {
    let form = { ...formState };

    switch (event.target.name) {
      case "title":
        form.title = event.target.value;
        break;
      case "description":
        form.description = event.target.value;
        break;
      case "deadline":
        form.deadline = event.target.value;
        break;
      case "priority":
        form.priority = event.target.value;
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
    const newSong = await addSong(form);
    songs.push(newSong);
    setSongState({ songs });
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
              description={song.description}
              deadline={song.deadline}
              done={song.done}
              priority={song.priority}
              key={song._id}
              markDone={() => doneHandler(index)}
              deleteSong={() => deleteHandler(index)}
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
          />
        </Grid>
      </Container>
      {/* End Footer */}

    </>
  );
}

export default SongsPage;
