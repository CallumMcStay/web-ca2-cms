import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import MenuItem from '@mui/material/MenuItem';

const AddSongForm = (props) => {
  return (
    <Box
      component="form"
      sx={{
        "& .MuiOutlinedInput-root": { m: 1, width: "30ch" },
      }}
      onSubmit={props.submit}
    >
      <div>
        <TextField
          required
          id="outlined-required"
          name="title"
          value={props.form.title}
          label="Song Title"
          slotProps={{ inputLabel: { shrink: true } }}
          onChange={(event) => props.change(event)}
        />
      </div>

      <div>
        <TextField
          required
          name="releasedate"
          value={props.form.releasedate}
          label="Release Date"
          slotProps={{ inputLabel: { shrink: true } }}
          type="date"
          onChange={(event) => props.change(event)}
        />
      </div>

      <div>
        <TextField
          select
          required
          name="genre"
          value={props.form.genre}
          label="Genre"
          slotProps={{ inputLabel: { shrink: true } }}
          onChange={(event) => props.change(event)}
        >
        <MenuItem value="Pop">Pop</MenuItem>
        <MenuItem value="R&B">R&B</MenuItem>
        <MenuItem value="Rock">Rock</MenuItem>
        <MenuItem value="Jazz">Jazz</MenuItem>
        <MenuItem value="Classical">Classical</MenuItem>
        <MenuItem value="Hip Hop">Hip Hop</MenuItem>
        </TextField>
      </div>

      <div>
        <TextField
          name="album"
          id="outlined-multiline-static"
          label="Album"
          value={props.form.album}
          slotProps={{ inputLabel: { shrink: true } }}
          multiline
          rows={4}
          onChange={(event) => props.change(event)}
        />
      </div>

      <div>
        <Button
          type="submit"
          variant="contained"
          color="primary"
          sx={{
            m: 1,
            p: 1,
            width: "95%",
          }}
        >
          {props.editing ? "Update Song" : "Add Song"}
        </Button>
        <Button
          type="button"
          variant="outlined"
          color="secondary"
          sx={{
            m: 1,
            p: 1,
            width: "95%",
          }}
          onClick={() => props.cancel()}
        >
          Cancel
        </Button>
      </div>
    </Box>
  );
};

export default AddSongForm;
