import React, { useState } from "react";
import axios from "axios";
// import Navbar from "./Navbar";
import {
  Box,
  Button,
  TextField,
  Typography,
  Container,
  Alert,
} from "@mui/material";

const SignupForm = () => {
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    mobile: "",
    username: "",
    password: "",
    email: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError(false);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/users/signup",
        formData
      );
      setMessage(res.data.message || "User registered successfully!");
      setFormData({
        firstname: "",
        lastname: "",
        mobile: "",
        username: "",
        password: "",
        email: "",
      });
    } catch (err) {
      setError(true);
      setMessage(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <>
      {/* <Navbar /> */}
      <Container maxWidth="sm" sx={{ mt: 5 }}>
        <Typography variant="h4" component="h1" gutterBottom align="center">
          Sign Up
        </Typography>

        {message && (
          <Alert severity={error ? "error" : "success"} sx={{ mb: 2 }}>
            {message}
          </Alert>
        )}

        <Box
          component="form"
          onSubmit={handleSubmit}
          noValidate
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >
          <TextField
            label="First Name"
            name="firstname"
            value={formData.firstname}
            onChange={handleChange}
            required
            fullWidth
          />
          <TextField
            label="Last Name"
            name="lastname"
            value={formData.lastname}
            onChange={handleChange}
            required
            fullWidth
          />
          <TextField
            label="Mobile Number"
            name="mobile"
            type="tel"
            value={formData.mobile}
            onChange={handleChange}
            required
            fullWidth
            inputProps={{ pattern: "[0-9]{10}" }}
            helperText="Enter 10-digit mobile number"
          />
          <TextField
            label="Username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
            fullWidth
          />
          <TextField
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
            fullWidth
          />
          <TextField
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            required
            fullWidth
            inputProps={{ minLength: 6 }}
            helperText="Minimum 6 characters"
          />

          <Button type="submit" variant="contained" color="primary" fullWidth>
            Register
          </Button>
        </Box>
      </Container>
    </>
  );
};

export default SignupForm;
