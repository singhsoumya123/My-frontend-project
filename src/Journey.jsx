import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Button,
  Box,
  Alert,
  CircularProgress,
} from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const Journey = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Parse query params
  const queryParams = new URLSearchParams(location.search);
  const bookingStatus = queryParams.get("status");
  const bookingId = queryParams.get("id");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!bookingId || !bookingStatus) {
      setMessage("Invalid booking details.");
    }
  }, [bookingId, bookingStatus]);

  const updateBookingStatus = async (newStatus) => {
    setLoading(true);
    setMessage("");
    try {
      await axios.post(`http://localhost:5000/api/trips/update-status`, {
        bookingId: bookingId,
        BookingStatus: newStatus,
      });

      setMessage(`Booking ${newStatus.toLowerCase()} successfully!`);
      setTimeout(() => {
        navigate("/mybooking");
      }, 2000);
    } catch (error) {
      console.error("Failed to update booking status:", error);
      setMessage("Failed to update booking status.");
    } finally {
      setLoading(false);
    }
  };

  if (!bookingId || !bookingStatus) {
    return (
      <Container maxWidth="sm" sx={{ mt: 8, textAlign: "center" }}>
        <Alert severity="error">Booking ID or status is missing.</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 8, textAlign: "center" }}>
      <Typography variant="h4" gutterBottom>
        Manage Booking
      </Typography>

      <Typography variant="body1" sx={{ mb: 4 }}>
        Booking ID: <strong>{bookingId}</strong>
      </Typography>

      {message && (
        <Alert
          severity={message.includes("successfully") ? "success" : "error"}
          sx={{ mb: 3 }}
        >
          {message}
        </Alert>
      )}

      {loading ? (
        <CircularProgress />
      ) : (
        <Box sx={{ display: "flex", justifyContent: "center", gap: 2 }}>
          {bookingStatus && bookingStatus.trim().toLowerCase() === "booked" ? (
            <>
              <Button
                variant="contained"
                color="success"
                onClick={() => updateBookingStatus("Completed")}
                sx={{ textTransform: "none", fontWeight: "bold" }}
              >
                Finish
              </Button>
            </>
          ) : (
            <Button
              variant="outlined"
              color="error"
              sx={{ textTransform: "none", fontWeight: "bold" }}
              onClick={() => updateBookingStatus("Cancelled")}
            >
              Cancel
            </Button>
          )}
        </Box>
      )}
    </Container>
  );
};

export default Journey;
