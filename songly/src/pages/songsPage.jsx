import Task from '../components/Task';
import AddTaskForm from '../components/Form';
import { useState, useEffect } from 'react';
import { getTasks, addTask, deleteTask, updateTask } from "../api/songly-api";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';

function TasksPage() {

  const [songState, setTaskState] = useState({ songs: [] });

  useEffect(() => {
    getTasks().then(songs => {
      setTaskState({ songs: songs });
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
    updateTask(songs[songIndex]);
    setTaskState({ songs });
  }

  const deleteHandler = (songIndex) => {
    const songs = [...songState.songs];
    const id = songs[songIndex]._id;
    songs.splice(songIndex, 1);
    deleteTask(id);
    setTaskState({ songs });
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
    const newTask = await addTask(form);
    songs.push(newTask);
    setTaskState({ songs });
  }

  return (
    <>
      {/* Task Card Grid */}
      <Container maxWidth="md" component="main">
        <Grid
          container
          spacing={5}
          sx={{
            justifyContent: "center"
          }}
        >
          {songState.songs.map((song, index) => (
            <Task
              title={song.title}
              description={song.description}
              deadline={song.deadline}
              done={song.done}
              priority={song.priority}
              key={song._id}
              markDone={() => doneHandler(index)}
              deleteTask={() => deleteHandler(index)}
            />
          ))}
        </Grid>
      </Container>
      {/* End Task Card Grid */}

      {/* Footer - Add Task Form */}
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
          <AddTaskForm
            submit={formSubmitHandler}
            change={formChangeHandler}
          />
        </Grid>
      </Container>
      {/* End Footer */}

    </>
  );
}

export default TasksPage;
