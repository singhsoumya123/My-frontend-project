import React, { useState } from "react";
import Navbar from "./Navbar";
import {
  Box,
  Button,
  Container,
  MenuItem,
  TextField,
  Typography,
  Alert,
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

const DestinationMaster = () => {
  const [formData, setFormData] = useState({
    state: "",
    city: "",
    image: null,
    priceperday: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  // Handle state selection
  const handleStateChange = (e) => {
    setFormData({ ...formData, state: e.target.value, city: "" });
  };

  // Generic field handler
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  // Form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError(false);

    const data = new FormData();
    data.append("state", formData.state);
    data.append("city", formData.city);
    data.append("image", formData.image);
    data.append("priceperday", formData.priceperday);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/destinations/add",
        data
      );
      setMessage("Destination added successfully!");
      setFormData({ state: "", city: "", image: null, priceperday: "" });
    } catch (err) {
      setError(true);
      setMessage("Failed to add destination.");
    }
  };

  return (
    <>
      <Navbar />
      <Container maxWidth="sm" sx={{ mt: 5 }}>
        <Typography variant="h4" gutterBottom>
          Destination Master
        </Typography>

        {message && (
          <Alert severity={error ? "error" : "success"} sx={{ mb: 2 }}>
            {message}
          </Alert>
        )}

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >
          <TextField
            select
            label="Select State"
            name="state"
            value={formData.state}
            onChange={handleStateChange}
            required
          >
            {Object.keys(indianStates).map((state) => (
              <MenuItem key={state} value={state}>
                {state}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="Select City"
            name="city"
            value={formData.city}
            onChange={handleChange}
            required
            disabled={!formData.state}
          >
            {(indianStates[formData.state] || []).map((city) => (
              <MenuItem key={city} value={city}>
                {city}
              </MenuItem>
            ))}
          </TextField>

          <Button variant="outlined" component="label">
            Upload Image
            <input
              type="file"
              name="image"
              hidden
              accept="image/*"
              onChange={handleChange}
              required
            />
          </Button>

          {formData.image && (
            <Typography variant="body2" color="text.secondary">
              Selected File: {formData.image.name}
            </Typography>
          )}

          <TextField
            label="Price Per Day"
            name="priceperday"
            value={formData.priceperday}
            onChange={handleChange}
            required
            type="number"
            inputProps={{ min: 0 }}
          />

          <Button type="submit" variant="contained" color="primary">
            Save Destination
          </Button>
        </Box>
      </Container>
    </>
  );
};

export default DestinationMaster;
