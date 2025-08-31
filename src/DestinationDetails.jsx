import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "./Navbar";
import {
  Container,
  Typography,
  TextField,
  MenuItem,
  Box,
  Button,
  Alert,
  Grid,
  Paper,
} from "@mui/material";
import axios from "axios";

const indianStates = {
  AndhraPradesh: [
    "Amaravati",
    "Vishakhapatnam",
    "Vijayawada",
    "Tirupati",
    "Guntur",
    "Rajahmundry",
    "Kakinada",
    "Kurnool",
  ],
  Assam: [
    "Dispur",
    "Guwahati",
    "Silchar",
    "Dibrugarh",
    "Jorhat",
    "Tezpur",
    "Nagaon",
  ],
  Bihar: [
    "Patna",
    "Gaya",
    "Bhagalpur",
    "Muzaffarpur",
    "Darbhanga",
    "Purnia",
    "Bihar Sharif",
  ],
  Chhattisgarh: [
    "Raipur",
    "Bilaspur",
    "Durg",
    "Bhilai",
    "Korba",
    "Raigarh",
    "Ambikapur",
  ],
  Goa: ["Panaji", "Margao", "Vasco da Gama", "Mapusa", "Ponda"],
  Gujarat: [
    "Ahmedabad",
    "Surat",
    "Vadodara",
    "Rajkot",
    "Jamnagar",
    "Junagadh",
    "Bhavnagar",
    "Anand",
  ],
  Haryana: [
    "Chandigarh",
    "Gurugram",
    "Faridabad",
    "Panipat",
    "Sonipat",
    "Rohtak",
    "Ambala",
  ],
  HimachalPradesh: [
    "Shimla",
    "Dharamshala",
    "Manali",
    "Solan",
    "Kangra",
    "Chamba",
  ],
  Jharkhand: [
    "Ranchi",
    "Jamshedpur",
    "Dhanbad",
    "Bokaro",
    "Deoghar",
    "Hazaribagh",
  ],
  Karnataka: [
    "Bengaluru",
    "Mysuru",
    "Mangaluru",
    "Hubli",
    "Davangere",
    "Belagavi",
  ],
  Kerala: [
    "Thiruvananthapuram",
    "Kochi",
    "Kozhikode",
    "Thrissur",
    "Kannur",
    "Alappuzha",
  ],
  MadhyaPradesh: ["Bhopal", "Indore", "Gwalior", "Jabalpur", "Ujjain", "Sagar"],
  Maharashtra: [
    "Mumbai",
    "Pune",
    "Nagpur",
    "Nashik",
    "Aurangabad",
    "Solapur",
    "Kolhapur",
  ],
  Odisha: ["Bhubaneswar", "Cuttack", "Puri", "Rourkela", "Sambalpur"],
  Punjab: ["Chandigarh", "Ludhiana", "Amritsar", "Jalandhar", "Patiala"],
  Rajasthan: ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Ajmer", "Bikaner"],
  TamilNadu: ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem"],
  Telangana: ["Hyderabad", "Warangal", "Nizamabad", "Karimnagar", "Khammam"],
  UttarPradesh: ["Lucknow", "Kanpur", "Agra", "Varanasi", "Meerut", "Aligarh"],
  Uttarakhand: ["Dehradun", "Haridwar", "Mussoorie", "Nainital", "Roorkee"],
  WestBengal: [
    "Kolkata",
    "Howrah",
    "Siliguri",
    "Asansol",
    "Durgapur",
    "Bardhaman",
  ],

  // For Union Territories and smaller regions:
  GoaUT: ["Panaji", "Margao", "Vasco da Gama"],
  ChandigarhUT: ["Chandigarh"],
  DelhiUT: ["New Delhi", "Delhi"],
  PuducherryUT: ["Puducherry", "Karaikal", "Mahe", "Yanam"],
  Tripura: ["Agartala"],
  Sikkim: ["Gangtok", "Namchi", "Mangan"],
};

const DestinationDetails = () => {
  const [searchParams] = useSearchParams();

  const destinationCity = searchParams.get("city") || "";
  const destinationState = searchParams.get("state") || "";
  const price = parseFloat(searchParams.get("price")) || 0;

  const [numDays, setNumDays] = useState("");
  const [totalCost, setTotalCost] = useState(null);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    fromState: "",
    fromCity: "",
    fromCityPrice: "",
    journeyDate: "",
    days: 1,
    destinationCity,
    destinationState,
  });

  const handleStateChange = (e) => {
    setFormData({
      ...formData,
      fromState: e.target.value,
      fromCity: "",
      fromCityPrice: "",
    });
  };

  const handlePerDayChange = (e) => {
    const days = parseInt(e.target.value);
    setNumDays(e.target.value);
    setFormData((prev) => ({ ...prev, days: days }));
  };

  const handleFromCityPriceChange = (e) => {
    const cityPrice = e.target.value;
    setFormData((prev) => ({ ...prev, fromCityPrice: cityPrice }));
  };

  const calculateTotalCost = (days, destPrice, cityPrice) => {
    const d = isNaN(days) || days <= 0 ? 0 : days;
    const cPrice = isNaN(cityPrice) ? 0 : cityPrice;
    const total = d * (destPrice + cPrice);
    setTotalCost(total > 0 ? total : null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(() => {
    const days = parseInt(formData.days);
    const fromCityPrice = parseFloat(formData.fromCityPrice);

    if (!isNaN(days) && days > 0) {
      const cityPriceNum = isNaN(fromCityPrice) ? 0 : fromCityPrice;
      setTotalCost(days * (price + cityPriceNum));
    } else {
      setTotalCost(null);
    }
  }, [formData.days, formData.fromCityPrice, price]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const days = parseInt(formData.days);
    const fromCityPriceNum = parseFloat(formData.fromCityPrice) || 0;
    const cost = days * (price + fromCityPriceNum);
    setTotalCost(cost);

    try {
      const bookingPayload = {
        fromState: formData.fromState,
        fromCity: formData.fromCity,
        fromCityPrice: parseFloat(formData.fromCityPrice) || 0,
        journeyDate: formData.journeyDate,
        days: parseInt(formData.days),
        destinationCity: formData.destinationCity,
        destinationState: formData.destinationState,
        pricePerDay: price,
        totalCost: cost,
        UserName: JSON.parse(localStorage.getItem("user")),
        BookingStatus: "Booked",
      };

      await axios.post("http://localhost:5000/api/trips/book", bookingPayload);
      setMessage("Trip booked successfully!");
    } catch (err) {
      console.error("Trip booking failed", err);
      setMessage("Trip booking failed");
    }
  };

  return (
    <>
      <Navbar />
      <Container maxWidth="lg" sx={{ mt: 5 }}>
        <Typography variant="h4" gutterBottom>
          Destination Details
        </Typography>

        {message && (
          <Alert
            severity={message.includes("successfully") ? "success" : "error"}
            sx={{ mb: 2 }}
          >
            {message}
          </Alert>
        )}

        <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
          <Grid container spacing={4}>
            {/* Destination Info */}
            <Grid item xs={12} md={4}>
              <Typography variant="h6" gutterBottom>
                Destination
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>City:</strong> {destinationCity}
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>State:</strong> {destinationState}
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>Price per day:</strong> ₹{price}
              </Typography>
              {totalCost !== null && (
                <Typography
                  variant="h6"
                  color="primary"
                  sx={{ mt: 2, fontWeight: "bold" }}
                >
                  Total Cost: ₹{totalCost.toFixed(2)}
                </Typography>
              )}
            </Grid>

            {/* Form Fields */}
            <Grid item xs={12} md={8}>
              <Box
                component="form"
                onSubmit={handleSubmit}
                sx={{ display: "flex", flexDirection: "column", gap: 3 }}
              >
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Destination State"
                      value={destinationState}
                      disabled
                      fullWidth
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Destination City"
                      value={destinationCity}
                      disabled
                      fullWidth
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      select
                      label="Trip From State"
                      name="fromState"
                      value={formData.fromState}
                      onChange={handleStateChange}
                      required
                      fullWidth
                    >
                      {Object.keys(indianStates).map((state) => (
                        <MenuItem key={state} value={state}>
                          {state}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      select
                      label="Trip From City"
                      name="fromCity"
                      value={formData.fromCity}
                      onChange={handleChange}
                      disabled={!formData.fromState}
                      required
                      fullWidth
                    >
                      {(indianStates[formData.fromState] || []).map((city) => (
                        <MenuItem key={city} value={city}>
                          {city}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="From City Price (₹)"
                      type="number"
                      name="fromCityPrice"
                      value={formData.fromCityPrice}
                      onChange={handleFromCityPriceChange}
                      inputProps={{ min: 0 }}
                      required
                      fullWidth
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Journey Date"
                      type="date"
                      name="journeyDate"
                      value={formData.journeyDate}
                      onChange={handleChange}
                      InputLabelProps={{ shrink: true }}
                      required
                      fullWidth
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Number of Days"
                      type="number"
                      name="days"
                      value={numDays}
                      onChange={handlePerDayChange}
                      inputProps={{ min: 1 }}
                      required
                      fullWidth
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <Button
                      type="submit"
                      variant="contained"
                      color="primary"
                      fullWidth
                    >
                      Book Trip
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </Grid>
          </Grid>

          {/* Google Maps Embed */}

          <Button
            variant="outlined"
            color="primary"
            href={`https://www.google.com/maps/dir/${encodeURIComponent(
              `${formData.fromCity}, ${formData.fromState}`
            )}/${encodeURIComponent(
              `${destinationCity}, ${destinationState}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            sx={{ mt: 3 }}
          >
            View Route on Google Maps
          </Button>
          <Box sx={{ mt: 6 }}>
            <Typography variant="h6" gutterBottom>
              Destination Location on Map
            </Typography>
            <iframe
              title="Google Map"
              width="100%"
              height="400"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${encodeURIComponent(
                `${destinationCity}, ${destinationState}`
              )}&output=embed`}
            ></iframe>
          </Box>
        </Paper>
      </Container>
    </>
  );
};

export default DestinationDetails;
