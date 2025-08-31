import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CircularProgress,
  Button,
  Box,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/destinations");
        setDestinations(res.data);
      } catch (err) {
        console.error("Failed to fetch destinations:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDestinations();
  }, []);

  if (loading) {
    return (
      <Container sx={{ mt: 10, textAlign: "center" }}>
        <CircularProgress size={60} />
      </Container>
    );
  }

  return (
    <>
      <Navbar />
      <Box
        sx={{
          background: "linear-gradient(135deg, #cb6b96ff 0%, #faf9f9ff 100%)",
          minHeight: "100vh",
          py: 6,
        }}
      >
        <Container maxWidth="lg">
          <Typography
            variant="h3"
            gutterBottom
            sx={{
              fontWeight: "bold",
              mb: 4,
              textAlign: "center",
              color: "#333",
              textShadow: "1px 1px 4px rgba(0,0,0,0.1)",
            }}
          >
            Explore Destinations
          </Typography>
          <Grid container spacing={4}>
            {destinations.map(({ _id, state, city, imageUrl, priceperday }) => (
              <Grid item xs={12} sm={6} md={4} key={_id}>
                <Card
                  sx={{
                    boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
                    borderRadius: 3,
                    transition: "transform 0.3s ease, box-shadow 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-10px)",
                      boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
                    },
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                  }}
                >
                  {imageUrl && (
                    <CardMedia
                      component="img"
                      height="220"
                      image={`http://localhost:5000/${imageUrl.replace(
                        /\\/g,
                        "/"
                      )}`}
                      alt={`${city}, ${state}`}
                      sx={{ borderTopLeftRadius: 12, borderTopRightRadius: 12 }}
                    />
                  )}
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography
                      variant="h6"
                      gutterBottom
                      sx={{ fontWeight: 700, color: "#2c3e50" }}
                    >
                      {city}, {state}
                    </Typography>
                    <Typography
                      variant="subtitle1"
                      sx={{ mb: 2, color: "#27ae60", fontWeight: "bold" }}
                    >
                      ₹{priceperday} / day
                    </Typography>
                    <Box display="flex" flexDirection="column" gap={1.5}>
                      {/* View Details Button */}
                      <Button
                        variant="contained"
                        color="success"
                        fullWidth
                        onClick={() =>
                          navigate(
                            `/destination-details?city=${city}&state=${state}&price=${priceperday}`
                          )
                        }
                        sx={{
                          fontWeight: "bold",
                          borderRadius: 2,
                          py: 1.2,
                          textTransform: "none",
                        }}
                      >
                        View Details
                      </Button>

                      {/* View on Map Button */}
                      <Button
                        variant="outlined"
                        color="primary"
                        fullWidth
                        component="a"
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          `${city}, ${state}`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        startIcon={<LocationOnIcon />}
                        sx={{
                          fontWeight: "bold",
                          borderRadius: 2,
                          py: 1.2,
                          textTransform: "none",
                        }}
                      >
                        View on Map
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </>
  );
};

export default Dashboard;
