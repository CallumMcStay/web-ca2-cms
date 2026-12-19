import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import DeleteIcon from "@mui/icons-material/Delete";
import FavoriteIcon from "@mui/icons-material/Favorite";
import EditIcon from "@mui/icons-material/Edit";
import Chip from "@mui/material/Chip";

const Song = (props) => {
  return (
    <Grid key={props.id} size={{ xs: 12, sm: 6, md: 4 }}>
      <Card
        sx={{
          border: props.favorite ? "1px solid #1DB954" : "1px solid #E0E0E0",
          backgroundColor: "#FFFFFF",
          padding: "20px",
          boxShadow: 3,
          borderRadius: "8px",
        }}
      >
        <CardHeader
          title={props.title}
          sx={{
            backgroundColor: "primary.main",
            color: "black",
            borderRadius: "5px",
            padding: "20px",
            textAlign: "center",
          }}
        />

        <CardContent>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "baseline",
              mb: 2,
              padding: "5px",
            }}
          >
            <Chip
              label={`Genre: ${props.genre}`}
              sx={{
                backgroundColor: "primary.main",
                color: "#FFFFFF",
                fontWeight: "bold",
              }}
              variant="filled"
              size="small"
            />
          </Box>

          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "baseline",
              mb: 2,
              padding: "20px",
            }}
          >
            <Chip
              label={`Release Date: ${props.releasedate}`}
              sx={{
                backgroundColor: "primary.main",
                color: "#FFFFFF",
                fontWeight: "bold",
              }}
              variant="filled"
              size="small"
            />
          </Box>

          <Typography
            component="p"
            variant="subtitle1"
            align="center"
            sx={{ fontStyle: "italic", color: "#5F6368" }}
          >
            {props.album}
          </Typography>
        </CardContent>
        <CardActions
          sx={{
            justifyContent: "center",
            gap: "1",
          }}
        >
          <Button
            variant="contained"
            size="small"
            sx={{ backgroundColor: "color=primary", color: "#FFFFFF" }}
            onClick={props.favoriteSong}
          >
            <FavoriteIcon color={props.favorite ? "error" : "inherit"} />
          </Button>

          <Button
            variant="contained"
            size="small"
            sx={{ backgroundColor: "#E22134", color: "#FFFFFF" }}
            onClick={props.deleteSong}
          >
            <DeleteIcon />
          </Button>

          <Button
            variant="contained"
            size="small"
            sx={{ backgroundColor: "primary.main", color: "#FFFFFF" }}
            onClick={props.editSong}
          >
            <EditIcon />
          </Button>
        </CardActions>
      </Card>
    </Grid>
  );
};

export default Song;
