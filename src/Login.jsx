import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Box,
  TextField,
  Button,
  Typography,
  Alert,
  Container,
  Paper,
  Link,
} from "@mui/material";

import backgroundImage from "./assets/login.png"; // make sure path is correct

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/users/login", {
        UserName: email,
        Password: password,
      });

      if (res.data.message === email) {
        setMessage(res.data.message);
        localStorage.setItem("user", JSON.stringify(res.data.message));
        navigate("/dashboard");
      }
    } catch (err) {
      setMessage(err.response?.data?.message || "Login failed");
      setError(true);
    }
  };

  return (
    <Container
      maxWidth="sm"
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        padding: 2,
      }}
    >
      <Paper
        elevation={8}
        sx={{
          width: "100%",
          bgcolor: "rgba(255, 255, 255, 0.9)",
          borderRadius: 3,
          p: 5,
          boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
          backdropFilter: "blur(10px)",
        }}
      >
        <Typography
          variant="h4"
          align="center"
          gutterBottom
          sx={{ fontWeight: "700", color: "#af4d85ff" }}
        >
          The Travel Diaries
        </Typography>

        <Typography
          variant="subtitle1"
          align="center"
          sx={{ mb: 3, color: "#555" }}
        >
          Welcome back! Please login to your account.
        </Typography>

        <Box component="form" onSubmit={handleLogin} noValidate>
          <TextField
            fullWidth
            size="small"
            label="User Name"
            variant="outlined"
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="username"
          />
          <TextField
            fullWidth
            size="small"
            label="Password"
            type="password"
            variant="outlined"
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />

          <Button
            type="submit"
            variant="contained"
            color="success"
            fullWidth
            size="medium"
            sx={{
              mt: 3,
              py: 1.5,
              fontWeight: "bold",
              textTransform: "none",
              borderRadius: 2,
              boxShadow: "0 4px 10px rgba(180, 66, 92, 0.4)",
              "&:hover": {
                backgroundColor: "#9a2c5fff",
                boxShadow: "0 6px 15px rgba(163, 71, 120, 0.6)",
              },
            }}
          >
            Login
          </Button>

          {message && (
            <Alert
              severity={error ? "error" : "success"}
              sx={{ mt: 3, fontSize: "0.9rem" }}
              variant="filled"
            >
              {message}
            </Alert>
          )}
        </Box>

        <Typography
          variant="body2"
          align="center"
          sx={{ mt: 4, color: "#555" }}
        >
          Don't have an account?{" "}
          <Link
            href="/SignupNoLogin"
            underline="hover"
            sx={{ color: "#a05375ff", fontWeight: "bold" }}
          >
            Register
          </Link>
        </Typography>
      </Paper>
    </Container>
  );
};

export default Login;
