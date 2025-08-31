import React from "react";
import Navbar from "./Navbar";
import {
  Card,
  CardContent,
  CardMedia,
  //   Typography,
  Container,
  Box,
  Button,
  Grid,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const AdminPanel = () => {
  const navigate = useNavigate();

  const handleAdminPanel = (page) => {
    navigate(page);
  };

  return (
    <>
      <Navbar />

      <Container maxWidth="md">
        <Box mt={5}>
          <Grid container spacing={4} justifyContent="center">
            {/* Sign Up Card */}
            <Grid item xs={12} md={6}>
              <Card elevation={4}>
                <CardMedia
                  component="img"
                  height="200"
                  image="./signup.png"
                  alt="Sign Up Banner"
                />
                <CardContent>
                  <Box display="flex" justifyContent="center">
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={() => handleAdminPanel("/SignupForm")}
                    >
                      Sign Up
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            {/* Destination Master Card */}
            <Grid item xs={12} md={6}>
              <Card elevation={4}>
                <CardMedia
                  component="img"
                  height="200"
                  image="./trip.jpg"
                  alt="Destination Master Banner"
                />
                <CardContent>
                  <Box display="flex" justifyContent="center">
                    <Button
                      variant="contained"
                      color="secondary"
                      onClick={() => handleAdminPanel("/DestinationMaster")}
                    >
                      Destination Master
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </>
  );
};

export default AdminPanel;
