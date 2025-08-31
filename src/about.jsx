import React from "react";
import { Container, Typography, Grid, Box, Paper } from "@mui/material";
import Navbar from "./Navbar";
import aboutImage from "./assets/about.jpeg";
const About = () => {
  return (
    <>
      <Navbar />
      <Box
        sx={{
          background: "linear-gradient(to right, #962b59ff, #f8fafaff)",
          minHeight: "50vh",
          py: 6,
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            {/* Image Section */}
            <Grid item xs={12} md={6}>
              <Box
                component="img"
                src={aboutImage}
                alt="About Travel Diaries"
                sx={{
                  width: "10%",
                  height: "auto",
                  borderRadius: 4,
                  boxShadow: 3,
                }}
              />
            </Grid>

            {/* Text Section */}
            <Grid item xs={12} md={6}>
              <Paper
                elevation={3}
                sx={{
                  p: 4,
                  borderRadius: 3,
                  backgroundColor: "white",
                }}
              >
                <Typography variant="h4" gutterBottom fontWeight="bold">
                  About The Travel Diaries
                </Typography>
                <Typography variant="body1" paragraph sx={{ color: "#444" }}>
                  The Travel Diaries is your trusted companion for discovering and
                  booking the best travel destinations across India. Whether
                  you're planning a short getaway or a long vacation, we bring
                  you curated travel experiences with transparency,
                  affordability, and ease.
                </Typography>
                <Typography variant="body1" paragraph sx={{ color: "#444" }}>
                  Our platform allows users to explore stunning destinations,
                  compare travel costs, and book trips effortlessly. Backed by
                  real-time data, responsive design, and a focus on user
                  experience, we strive to make your travel dreams a reality.
                </Typography>
                <Typography variant="body1" sx={{ color: "#555", mt: 2 }}>
                  🌍 Built by travel lovers, for travel lovers.
                </Typography>
              </Paper>
            </Grid>
          </Grid>

          {/* Vision / Mission Section */}
          <Box mt={8}>
            <Typography
              variant="h5"
              align="center"
              gutterBottom
              fontWeight="bold"
            >
              Our Mission
            </Typography>
            <Typography
              variant="body1"
              align="center"
              sx={{ maxWidth: "800px", mx: "auto", color: "#444" }}
            >
              To make travel more accessible, exciting, and budget-friendly for
              everyone by providing a seamless booking experience and
              hand-picked destinations that you'll never forget.
            </Typography>
          </Box>
        </Container>
      </Box>
    </>
  );
};

export default About;
