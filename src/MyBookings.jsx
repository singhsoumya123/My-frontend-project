import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Typography,
  Paper,
  Grid,
  Divider,
  CircularProgress,
  Alert,
  Tabs,
  Tab,
  Box,
  Button,
} from "@mui/material";
import Navbar from "./Navbar";
import axios from "axios";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tabValue, setTabValue] = useState(0); // 0 = Active, 1 = Closed
  const navigate = useNavigate();

  const username = JSON.parse(localStorage.getItem("user"));

  const getStatusColor = (status) => {
    switch (status) {
      case "Booked":
        return "green";
      case "Completed":
        return "orange";
      case "Cancelled":
        return "red";
      default:
        return "black";
    }
  };

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/trips/mybookings/${username}`
        );
        setBookings(res.data.bookings);
      } catch (err) {
        console.error("Error fetching bookings:", err);
        setError("Failed to fetch bookings.");
      } finally {
        setLoading(false);
      }
    };

    if (username) {
      fetchBookings();
    } else {
      setError("User not logged in.");
      setLoading(false);
    }
  }, [username]);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleJourney = (status, id) => {
    navigate(`/Journey?status=${status}&id=${id}`);
  };

  const activeBookings = bookings.filter(
    (booking) => booking.BookingStatus === "Booked"
  );

  const closedBookings = bookings.filter(
    (booking) =>
      booking.BookingStatus === "Completed" ||
      booking.BookingStatus === "Cancelled"
  );

  const renderBookingList = (bookingList) =>
    bookingList.length === 0 ? (
      <Alert severity="info">No bookings found.</Alert>
    ) : (
      bookingList.map((booking, index) => (
        <Paper key={index} sx={{ p: 3, mb: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Typography>
                <strong>From:</strong> {booking.fromCity}, {booking.fromState}
              </Typography>
              <Typography>
                <strong>To:</strong> {booking.destinationCity},{" "}
                {booking.destinationState}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography>
                <strong>Journey Date:</strong>{" "}
                {new Date(booking.journeyDate).toLocaleDateString("en-IN", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </Typography>
              <Typography>
                <strong>Days:</strong> {booking.days}
              </Typography>
              <Typography>
                <strong>Total Cost:</strong> ₹{booking.totalCost}
              </Typography>
              <Typography>
                <strong>Booking Status:</strong>{" "}
                <Typography
                  component="span"
                  sx={{
                    color: getStatusColor(booking.BookingStatus),
                    fontWeight: "bold",
                  }}
                >
                  {booking.BookingStatus}
                </Typography>
              </Typography>

              {/* Show buttons only if booking is still active */}
              {booking.BookingStatus === "Booked" && (
                <Box sx={{ mt: 2 }}>
                  <Button
                    variant="outlined"
                    color="error"
                    onClick={() => handleJourney("Cancelled", booking._id)}
                    sx={{
                      textTransform: "none",
                      fontWeight: "bold",
                      borderRadius: 2,
                      px: 3,
                      py: 1,
                      mr: 2,
                      "&:hover": {
                        backgroundColor: "#ffe6e6",
                      },
                    }}
                  >
                    Cancel Booking
                  </Button>

                  <Button
                    variant="contained"
                    color="warning"
                    onClick={() => handleJourney("Booked", booking._id)}
                    sx={{
                      textTransform: "none",
                      fontWeight: "bold",
                      borderRadius: 2,
                      px: 3,
                      py: 1,
                      "&:hover": {
                        backgroundColor: "#2e7d32",
                      },
                    }}
                  >
                    Journey Done
                  </Button>
                </Box>
              )}
            </Grid>
          </Grid>
          <Divider sx={{ mt: 2 }} />
        </Paper>
      ))
    );

  return (
    <>
      <Navbar />
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Typography variant="h4" gutterBottom>
          My Bookings
        </Typography>

        {loading ? (
          <CircularProgress />
        ) : error ? (
          <Alert severity="error">{error}</Alert>
        ) : (
          <>
            <Tabs
              value={tabValue}
              onChange={handleTabChange}
              indicatorColor="primary"
              textColor="primary"
              sx={{ mb: 3 }}
            >
              <Tab label="Active Bookings" />
              <Tab label="Closed Bookings" />
            </Tabs>

            <Box>
              {tabValue === 0
                ? renderBookingList(activeBookings)
                : renderBookingList(closedBookings)}
            </Box>
          </>
        )}
      </Container>
    </>
  );
};

export default MyBookings;
