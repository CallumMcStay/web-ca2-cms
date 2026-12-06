import { useContext, useState } from "react";
import { Navigate, useLocation } from "react-router";
import { AuthContext } from "../contexts/authContext";
import { Link } from "react-router";
import { Container, Typography, TextField, Button, Stack } from "@mui/material";

const LoginPage = () => {
  const context = useContext(AuthContext);

  const [artistName, setArtistName] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const login = async () => {
    setErrorMessage("Something went wrong, please try again.");
    const result = await context.authenticate(artistName, password);
    if (!result.token) {
      setErrorMessage(result.msg);
    }
  };

  let location = useLocation();

  // Set 'from' to path where browser is redirected after a successful login - either / or the protected path artist requested
  const { from } = location.state
    ? { from: location.state.from.pathname }
    : { from: "/" };

  if (context.isAuthenticated === true) {
    return <Navigate to={from} />;
  }

  return (
    <Container maxWidth="xs" sx={{ mt: 4, textAlign: "center" }}>
      <Stack spacing={2}>
        <Typography variant="h4">Login page</Typography>

        <Typography>You must log in to view the protected pages</Typography>

        <TextField
          id="artistname"
          label="Artist name"
          onChange={(e) => {
            setArtistName(e.target.value);
          }}
        />

        <TextField
          id="password"
          label="Password"
          type="password"
          onChange={(e) => {
            setPassword(e.target.value);
          }}
        />

        {errorMessage && (
          <Typography color="error" role="alert">
            {errorMessage}
          </Typography>
        )}
        <Button variant="contained" onClick={login}>
          Log in
        </Button>

        <Typography>
          Not Registered? <Link to="/signup">Sign Up!</Link>
        </Typography>
      </Stack>
    </Container>
  );
};

export default LoginPage;
